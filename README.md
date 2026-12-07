# Business Starter Kit

A local demo of a shared business-page template for fictional businesses.

## Local preview

Use Node.js 22 or newer, npm, and Python 3 for the local static preview.

```sh
npm ci
npm run lint
npm run typecheck
npm run build
python3 -m http.server 4173 --bind 127.0.0.1 --directory out
```

Open <http://127.0.0.1:4173/>. In another terminal, run `npm run smoke` to check the index, business routes, and 404. For development, run `npm run dev -- --hostname 127.0.0.1`.

Add a business by adding one entry in `src/businesses/entries.ts`, using the options in `src/businesses/config.ts`. Rebuild to generate its page. All examples are fictional and inquiry sections are labeled demo-only — no message will be sent.

See the [implementation log](docs/implementation.md) for verification results.

## Architecture

See the [workspace map](CONTEXT.md) and [architecture decisions](docs/decisions.md).
