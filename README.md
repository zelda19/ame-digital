# Ame Digital

**A website starter kit for small businesses.**

[**View the live demo →**](https://ame-digitals.vercel.app/)

Three fictional businesses (a salon, a café, and a bicycle repair shop) show how one shared template can support different branding, content, and sections. Inquiries are for demonstration only; no messages are sent.

## Quick start

Requires Node.js 22 or newer and npm.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open [localhost:3000](http://localhost:3000/).

## Verify and preview the static build

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

To serve the static export in `out/`, use Python 3:

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory out
```

Open [localhost:4173](http://127.0.0.1:4173/). With the preview running, use `npm run smoke` to check the index, both café preview images, business pages, and 404 behavior.

## Add a business

Add an entry to the [business configurations](src/businesses/entries.ts) using the [configuration schema](src/businesses/config.ts). Rebuild to generate the new page. No shared UI changes are required.

## Project documentation

Built with Next.js, TypeScript, and Tailwind CSS. If you have the local project docs, see `CONTEXT.md` for the workspace map, `docs/decisions.md` for architecture decisions, and `docs/implementation.md` for verification results.
