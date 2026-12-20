"""Ladakh Voyages API.

logging: email errors are printed to the console.

Run:   uvicorn app.main:app --reload --port 8000
Docs:  http://localhost:8000/docs   (interactive, try every endpoint from the browser)
"""
from contextlib import asynccontextmanager

import psycopg
import logging

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles

from .config import CORS_ORIGINS, UPLOADS_DIR
from .db import pool
from .routers import admin, catalog, inquiries


logging.basicConfig(level=logging.INFO)


@asynccontextmanager
async def lifespan(app: FastAPI):
    pool.open()
    yield
    pool.close()


app = FastAPI(title="Ladakh Voyages API", version="1.0.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE"],
    allow_headers=["Content-Type", "X-Admin-Key"],
)


FRIENDLY = {  # Pydantic error type -> message shown to the customer
    "missing": "This field is required",
    "string_type": "This field is required",
    "string_too_short": "Please enter at least {min_length} characters",
    "string_too_long": "Please keep this under {max_length} characters",
    "greater_than_equal": "Must be at least {ge}",
    "less_than_equal": "Must be at most {le}",
    "int_parsing": "Please enter a number",
    "date_from_datetime_parsing": "Please choose a valid date",
    "date_parsing": "Please choose a valid date",
    "literal_error": "Please choose one of the options",
}


@app.exception_handler(RequestValidationError)
async def validation_error(request: Request, exc: RequestValidationError):
    """422 with a simple list the frontend can show next to the fields: [{field, message}]."""
    errors = []
    for e in exc.errors():
        loc = [str(p) for p in e["loc"] if p not in ("body", "query", "path")]
        template = FRIENDLY.get(e["type"])
        message = template.format(**e.get("ctx", {})) if template else e["msg"].removeprefix("Value error, ")
        errors.append({"field": ".".join(loc) or None, "message": message})
    return JSONResponse(status_code=422, content={"detail": "Please check the highlighted fields.", "errors": errors})


@app.exception_handler(psycopg.OperationalError)
async def db_down(request: Request, exc: psycopg.OperationalError):
    return JSONResponse(status_code=503, content={"detail": "Database is not reachable. Please try again shortly."})


@app.get("/api/health", tags=["health"])
def health():
    with pool.connection() as conn:
        conn.execute("SELECT 1")
    return {"status": "ok"}


app.include_router(catalog.router)
app.include_router(inquiries.router)
app.include_router(admin.router)
app.mount("/uploads", StaticFiles(directory=UPLOADS_DIR), name="uploads")
