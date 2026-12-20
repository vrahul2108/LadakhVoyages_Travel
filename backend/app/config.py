"""Settings read from environment variables (or a .env file in backend/)."""
import os
from pathlib import Path

from dotenv import load_dotenv

BACKEND_DIR = Path(__file__).resolve().parent.parent
load_dotenv(BACKEND_DIR / ".env")

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://ladakh:ladakh@localhost:5433/ladakh_voyages")
CORS_ORIGINS = [o.strip() for o in os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",") if o.strip()]

# Admin panel password (sent by the admin panel as the X-Admin-Key header). Empty = admin disabled.
ADMIN_API_KEY = os.getenv("ADMIN_API_KEY", "")

# SMTP (email). Leave SMTP_HOST empty to switch email off (inquiries are still saved).
SMTP_HOST = os.getenv("SMTP_HOST", "")
SMTP_PORT = int(os.getenv("SMTP_PORT", "587"))           # 587 = STARTTLS, 465 = SSL
SMTP_USER = os.getenv("SMTP_USER", "")
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD", "")
SMTP_FROM = os.getenv("SMTP_FROM", SMTP_USER)             # e.g. "Ladakh Voyages <bookings@yourdomain.com>"
TEAM_EMAILS = [e.strip() for e in os.getenv("TEAM_EMAILS", "").split(",") if e.strip()]  # who gets new inquiries

MIGRATIONS_DIR = BACKEND_DIR / "migrations"
SEED_DIR = BACKEND_DIR / "seed_data"
UPLOADS_DIR = BACKEND_DIR / "uploads"          # admin-uploaded photos, served at /uploads/...
UPLOADS_DIR.mkdir(exist_ok=True)
