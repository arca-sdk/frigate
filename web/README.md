This is the Frigate frontend which connects to and provides a User Interface to the Python backend.

# Web Development

## Installing Web Dependencies

The web app is part of a pnpm workspace with the shared packages in `/packages`.
From the repository root, run:

```bash
pnpm install
```

## Running development frontend

Within `/web`, run:

```bash
PROXY_HOST=<ip_address:port> pnpm run dev
```

The Proxy Host can point to your existing Frigate instance. Otherwise defaults to `localhost:5000` if running Frigate on the same machine.

## Extensions
Install these IDE extensions for an improved development experience:
- eslint
