"""Apply SQL migrations from backend/migrations in filename order.

Usage:  python -m app.migrate

Each file is applied once; applied files are recorded in the `schema_migrations` table.
To change the schema later, add a new file (e.g. 002_add_column.sql) - never edit an applied one.
"""
from .config import MIGRATIONS_DIR
from .db import connect


def migrate() -> list[str]:
    applied_now = []
    with connect() as conn:
        conn.execute(
            "CREATE TABLE IF NOT EXISTS schema_migrations ("
            " filename TEXT PRIMARY KEY, applied_at TIMESTAMPTZ NOT NULL DEFAULT now())"
        )
        done = {r["filename"] for r in conn.execute("SELECT filename FROM schema_migrations")}
        for path in sorted(MIGRATIONS_DIR.glob("*.sql")):
            if path.name in done:
                continue
            with conn.transaction():
                conn.execute(path.read_text(encoding="utf-8"))
                conn.execute("INSERT INTO schema_migrations (filename) VALUES (%s)", (path.name,))
            applied_now.append(path.name)
    return applied_now


if __name__ == "__main__":
    names = migrate()
    print("Applied:", ", ".join(names) if names else "nothing (database is up to date)")
