#!/usr/bin/env python3

import os
from app.config import get_settings

print("Environment variables:")
for key in ["DATABASE_HOST", "DATABASE_PORT", "DATABASE_USER", "DATABASE_PASSWORD", "DATABASE_NAME"]:
    print(f"{key}={os.environ.get(key, 'NOT SET')}")

print("\nSettings:")
settings = get_settings()
print(f"database_host={settings.database_host}")
print(f"database_port={settings.database_port}")
print(f"database_user={settings.database_user}")
print(f"database_password={settings.database_password}")
print(f"database_name={settings.database_name}")
