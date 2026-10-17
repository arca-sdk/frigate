/**
 * Generates the TypeScript contracts from what the backend publishes:
 *
 * - docs/static/frigate-api.yaml, from generate_api_auth_spec.py, becomes
 *   src/generated/api.ts. Its info.version is the API version.
 * - schema/frigate-config.schema.json, from generate_client_schemas.py,
 *   becomes src/generated/config.ts.
 *
 * Run it after either of those changes: `pnpm contracts:generate`. Pass
 * --check to fail instead of writing when the output is stale.
 */

import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { compile, type JSONSchema } from "json-schema-to-typescript";
import openapiTS, { astToString } from "openapi-typescript";

const root = new URL("../", import.meta.url);
const repoRoot = new URL("../../", root);
const specUrl = new URL("docs/static/frigate-api.yaml", repoRoot);
const configSchemaUrl = new URL("schema/frigate-config.schema.json", root);

const banner = (source: string) =>
  `/* Generated from ${source} by packages/contracts/scripts/generate.ts. Do not edit. */\n\n`;

async function generateApi(): Promise<{ api: string; version: number }> {
  const spec = await readFile(specUrl, "utf8");
  const version = Number(
    /^info:\n(?:\s+.*\n)*?\s+version: '?(\d+)'?$/m.exec(spec)?.[1],
  );
  if (!Number.isInteger(version)) {
    throw new Error("frigate-api.yaml has no integer info.version");
  }

  const ast = await openapiTS(specUrl, { alphabetize: true });
  return {
    api: banner("docs/static/frigate-api.yaml") + astToString(ast),
    version,
  };
}

/**
 * Pydantic titles every field ("Live stream names"), and json-schema-to-typescript
 * would turn each title into its own named type. Only the definitions' titles
 * name types worth exporting.
 */
function dropFieldTitles(node: unknown, isDefinition = false): unknown {
  if (Array.isArray(node)) {
    return node.map((item) => dropFieldTitles(item));
  }
  if (node === null || typeof node !== "object") {
    return node;
  }

  // A $ref with its own description would be copied into a new type at each
  // use (AudioConfig1, AudioConfig2...); behind allOf it stays one type.
  if ("$ref" in node && Object.keys(node).length > 1) {
    const { $ref, ...rest } = node as Record<string, unknown>;
    return dropFieldTitles({ ...rest, allOf: [{ $ref }] }, isDefinition);
  }

  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(node)) {
    if (key === "title" && !isDefinition) {
      continue;
    }
    if (key === "$defs") {
      result[key] = Object.fromEntries(
        Object.entries(value as Record<string, unknown>).map(([name, def]) => [
          name,
          dropFieldTitles(def, true),
        ]),
      );
      continue;
    }
    result[key] = dropFieldTitles(value);
  }
  return result;
}

async function generateConfig(): Promise<string> {
  const schema = JSON.parse(
    await readFile(configSchemaUrl, "utf8"),
  ) as JSONSchema;
  const prepared = dropFieldTitles(schema, true) as JSONSchema;
  prepared.title = "FrigateConfig";

  const types = await compile(prepared, "FrigateConfig", {
    bannerComment: banner("schema/frigate-config.schema.json").trimEnd(),
    additionalProperties: false,
    format: true,
    unreachableDefinitions: false,
  });
  return types;
}

function versionModule(version: number): string {
  return (
    banner("docs/static/frigate-api.yaml") +
    "/** The API version these contracts describe. */\n" +
    `export const API_VERSION = ${version};\n`
  );
}

async function main() {
  const check = process.argv.includes("--check");
  const { api, version } = await generateApi();
  const outputs: Record<string, string> = {
    "src/generated/api.ts": api,
    "src/generated/apiVersion.ts": versionModule(version),
    "src/generated/config.ts": await generateConfig(),
  };

  const stale: string[] = [];
  for (const [path, contents] of Object.entries(outputs)) {
    const url = new URL(path, root);
    if (check) {
      const current = await readFile(url, "utf8").catch(() => "");
      if (current !== contents) {
        stale.push(path);
      }
    } else {
      await writeFile(url, contents);
      console.log(`Wrote ${fileURLToPath(url)}`);
    }
  }

  if (stale.length > 0) {
    console.error(
      `Out of date: ${stale.join(", ")}. Run pnpm contracts:generate.`,
    );
    process.exitCode = 1;
  }
}

await main();
