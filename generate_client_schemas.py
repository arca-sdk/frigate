"""Generate the JSON schemas that client contracts are built from.

The OpenAPI spec (generate_api_auth_spec.py) types most endpoints, but /config
returns the whole Frigate config as a plain dict. This script exports the
config's shape as the API serializes it, and packages/contracts turns it into
TypeScript (`pnpm contracts:generate`).

/config dumps with exclude_none, so fields that accept or default to None
may be missing from the response.

Usage (from the repository root):

    python3 generate_client_schemas.py            # write the schemas
    python3 generate_client_schemas.py --check    # CI guard: fail if stale
"""

import argparse
import json
import logging
import sys
from pathlib import Path
from typing import Any

from pydantic.json_schema import GenerateJsonSchema
from pydantic_core import core_schema

from frigate.config import FrigateConfig

logging.basicConfig(level=logging.INFO, format="%(message)s")
logger = logging.getLogger("generate_client_schemas")

REPO_ROOT = Path(__file__).resolve().parent
SCHEMA_DIR = REPO_ROOT / "packages" / "contracts" / "schema"
CONFIG_SCHEMA = SCHEMA_DIR / "frigate-config.schema.json"

# core schema wrappers that hold the schema a value is checked against
WRAPPER_TYPES = {
    "default",
    "function-after",
    "function-before",
    "function-wrap",
    "json-or-python",
}


def accepts_none(schema: core_schema.CoreSchema) -> bool:
    """Whether a field with this core schema can hold None."""
    match schema["type"]:
        case "default" if schema.get("default", ...) is None:
            return True
        case "nullable" | "none":
            return True
        case "union":
            return any(
                accepts_none(choice[0] if isinstance(choice, tuple) else choice)
                for choice in schema["choices"]
            )
        case wrapper if wrapper in WRAPPER_TYPES:
            inner = schema.get("schema") or schema.get("python_schema")
            return inner is not None and accepts_none(inner)
        case _:
            return False


class ResponseJsonSchema(GenerateJsonSchema):
    """Marks a field required when the response always includes it."""

    def field_is_required(
        self,
        field: core_schema.ModelField
        | core_schema.DataclassField
        | core_schema.TypedDictField,
        total: bool,
    ) -> bool:
        if self.mode == "serialization":
            return not accepts_none(field["schema"])
        return super().field_is_required(field, total)


def config_schema() -> dict[str, Any]:
    return FrigateConfig.model_json_schema(
        mode="serialization", schema_generator=ResponseJsonSchema
    )


def render(schema: dict[str, Any]) -> str:
    return json.dumps(schema, indent=2, sort_keys=True) + "\n"


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument(
        "--check",
        action="store_true",
        help="fail if the committed schemas are out of date",
    )
    args = parser.parse_args()

    rendered = render(config_schema())

    if args.check:
        current = CONFIG_SCHEMA.read_text() if CONFIG_SCHEMA.exists() else ""
        if current != rendered:
            logger.error(
                "%s is out of date; run python3 generate_client_schemas.py",
                CONFIG_SCHEMA.relative_to(REPO_ROOT),
            )
            return 1
        logger.info("Client schemas are up to date")
        return 0

    SCHEMA_DIR.mkdir(parents=True, exist_ok=True)
    CONFIG_SCHEMA.write_text(rendered)
    logger.info("Wrote %s", CONFIG_SCHEMA.relative_to(REPO_ROOT))
    return 0


if __name__ == "__main__":
    sys.exit(main())
