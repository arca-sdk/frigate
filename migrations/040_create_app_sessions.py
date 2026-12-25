"""Peewee migrations -- 040_create_app_sessions.py.

Creates the table of signed-in apps and their refresh tokens.
"""

import peewee as pw

SQL = pw.SQL


def migrate(migrator, database, fake=False, **kwargs):
    migrator.sql(
        'CREATE TABLE IF NOT EXISTS "appsession" ('
        '"id" VARCHAR(32) NOT NULL PRIMARY KEY, '
        '"username" VARCHAR(30) NOT NULL, '
        '"name" VARCHAR(100) NOT NULL, '
        '"refresh_token_hash" VARCHAR(64) NOT NULL, '
        '"previous_refresh_token_hash" VARCHAR(64), '
        '"rotated_at" DATETIME, '
        '"created_at" DATETIME NOT NULL, '
        '"last_used_at" DATETIME NOT NULL)'
    )
    migrator.sql(
        'CREATE INDEX IF NOT EXISTS "appsession_username" ON "appsession" ("username")'
    )


def rollback(migrator, database, fake=False, **kwargs):
    migrator.sql('DROP TABLE IF EXISTS "appsession"')
