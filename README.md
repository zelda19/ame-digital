# Ame Digital

**A website starter kit for small businesses in San Mateo, Rizal.**

[**View the live demo →**](https://ame-digitals.vercel.app/)

Four fictional San Mateo, Rizal businesses (a café, a vet & grooming clinic, a salon, and a bicycle repair shop) show how one shared template supports distinct branding, service groups, sample location cards, and interactive customer inquiry builders. Fictional business addresses and demo actions are explicitly labeled as samples.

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

Open [localhost:4173](http://127.0.0.1:4173/). With the preview running, use `npm run smoke` to check the showcase, all preview images, fonts, all four business pages, and 404 behavior.

## Configure Ame Digital contact channels

Set optional live contact channels (`messengerUrl`, `facebookUrl`, `phone`, `email`) and pilot offer copy in [src/config/site.ts](src/config/site.ts). Unset channels are omitted cleanly from the homepage UI.

## Edit or add a demo business

Each demo has its own folder in [`src/businesses/`](src/businesses/). Start with its `config.ts` to edit copy, prices, hours, or branding options. The same folder contains its illustrations, layout styles, and any custom service sections.

To add a demo using an existing layout, create `src/businesses/<slug>/config.ts` using the [shared schema](src/businesses/config.ts), register it in [`entries.ts`](src/businesses/entries.ts), and rebuild. The route and common page sections are shared.

## Project documentation

In the storefront motion reel, wait for the animated guide ring to have a positive radius before drawing it: a negative canvas arc radius stops playback before it can loop.
After resolving a merge in the reel, check both versions for stray conflict markers and verify playback past 15 seconds.

Built with Next.js, TypeScript, and Tailwind CSS. If you have the local project docs, see `CONTEXT.md` for the workspace map, `docs/decisions.md` for architecture decisions, and `docs/implementation.md` for verification results.
