from __future__ import annotations

import logging
import time

from sqlalchemy import text
from sqlalchemy.exc import OperationalError

from .database import engine

logger = logging.getLogger(__name__)


def wait_for_db(max_attempts: int = 10, delay_seconds: int = 2) -> None:
    attempt = 0
    while attempt < max_attempts:
        try:
            with engine.connect() as connection:
                connection.execute(text("SELECT 1"))
            logger.info("Database connection established")
            return
        except OperationalError:
            attempt += 1
            logger.warning("Database unavailable, retrying in %s seconds...", delay_seconds)
            time.sleep(delay_seconds)
    raise RuntimeError("Database connection could not be established after multiple attempts")


if __name__ == "__main__":
    wait_for_db()
