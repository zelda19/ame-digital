# Implementation log

## Current status

Complete. All four phase gates passed.

## Workspace scaffold verification

- `python -I` scaffold check: **PASS**. Found all 9 expected Markdown files and all 4 checked directories (`docs`, `src/app`, `src/components`, `src/businesses`). All 20 relative links resolved inside the project, and `AGENTS.md` was under 60 lines.
- Application verification was not run: the app has not been implemented.

## Phase 1: Establish the workspace

Deliver: repository-local ICM documentation; Next.js, TypeScript, and Tailwind CSS scaffold; shared `BusinessConfig` type and configuration validation.

Gate:
- A fresh agent session reaches the relevant contract and input within two reads after `AGENTS.md`.
- All relative documentation links resolve.
- The application builds independently of the Obsidian vault.

Results: Cold walk followed `AGENTS.md` → `src/CONTEXT.md` → `docs/requirements.md` and `AGENTS.md` → `docs/CONTEXT.md` → `CONTEXT.md`; 20 relative links resolved. `npm install` and `NEXT_TELEMETRY_DISABLED=1 npm run build` succeeded from the project folder without vault inputs. Type-check passed; lint reported one PostCSS export-style warning.

## Phase 2: Prove the shared page

Deliver: fictional salon configuration; reusable page sections; configurable colors, typography, imagery, and optional sections.

Gate:
- All required business information renders from configuration.
- Mobile and desktop layouts have no horizontal overflow.
- Contact actions have clear labels and visible keyboard focus.
- Invalid or missing required configuration fields produce clear errors.

Results: Production build generated `/petal-part`. Chromium at 360px and 1280px confirmed configuration content, no horizontal overflow, and a labeled email link with a 3px outline on Tab. A malformed entry reported both the missing `name` and invalid `palette`.

## Phase 3: Prove reuse

Deliver: fictional café and repair shop configurations; demo index linking to all three pages; shared dynamic route with static generation.

Gate:
- All three businesses display distinct branding and content using the same route and components.
- No industry-specific rendering branches.
- Adding a fourth business requires only a configuration entry, without modifying shared UI components.
- Automated smoke checks verify all three routes and an unknown route returning a 404.

Results: Build listed all three slugs under the same static `[slug]` route. Source review found branches only for optional content and imagery, not industry. An isolated copy generated `/fourth-demo` after changing only `entries.ts`. `npm run smoke` passed the index, distinct markers and palettes for all three pages, and the unknown-route 404.

Lesson: smoke checks should accept normalized links with or without a trailing slash; Next.js removed it in the initial server build.

## Phase 4: Verify the handoff

Deliver: static export, README with installation and preview instructions, and recorded verification results.

Gate:
- From a clean checkout, installation, linting, type-checking, building, and previewing succeed without secrets or the startup vault.
- All three demos pass phone, tablet, and desktop layout checks.
- Keyboard navigation, readable contrast, and contact destinations are verified.
- All businesses are clearly labeled fictional.

Results:
- The project has no Git metadata, so clean-checkout verification used a fresh project-local source copy without dependencies, generated output, `.env` files, or vault inputs. `npm ci`, `npm run lint`, `npm run typecheck`, and `npm run build` succeeded there. The nested copy emitted a workspace-root inference warning; a build at the project root succeeded without it and produced `out/404.html`.
- Python served `out/` on loopback. `npm run smoke` passed the index, all three routes, and an unknown route returning HTTP 404.
- Chromium passed nine layout checks: every business at 360px, 768px, and 1440px with no horizontal overflow. Tab reached the three index links in order and each business’s contact link showed a visible outline.
- All three pages showed “Fictional business demo.” Contact links matched the configured `mailto:` destinations under `example.invalid`; no mail was sent. Minimum measured text contrast was 10.51:1 for the salon, 9.61:1 for the café, and 9.91:1 for the repair shop.
- Impeccable’s mechanical scan returned no findings for the changed UI files.

## Phase 5: Apply approved Open Door visual design

Deliver: Open Door showcase index (`/`), configuration-driven business variants (`palette`, `typography`, `heroTone`, `frame`, `imagery`, optional `offerings` and `gallery`), inquiry preparation checklist without fake `mailto:` actions, and updated smoke checks.

Gate:
- `npm run lint`, `npm run typecheck`, and `NEXT_TELEMETRY_DISABLED=1 npm run build` pass without warnings or vault dependencies; `prototypes/` and `reference/` stay out of `out/`.
- Invalid or missing configuration fields fail validation with field-level messages, and adding a fourth business requires only an entry in `src/businesses/entries.ts`.
- `npm run smoke` verifies the Open Door showcase, all three distinct business routes, absence of `mailto:` links, and an unknown route returning HTTP 404.
- Phone (`320px`, `360px`, `390px`), tablet (`768px`), and desktop (`1440px`) layouts have no horizontal overflow, tap targets meet `44px` minimum height, keyboard Tab shows a `3px` solid focus outline on every link, and visible text contrast meets WCAG AA (`≥ 4.5:1`).

Results:
- `npm run lint`, `npm run typecheck`, and `NEXT_TELEMETRY_DISABLED=1 npm run build` exited 0 and generated `/`, `/petal-part/`, `/moss-kettle/`, `/small-sprocket/`, and `out/404.html` with no `prototypes/` or `reference/` files in `out/`.
- `node --experimental-strip-types` confirmed `validateBusiness` reported both missing `name` and invalid `palette` on a malformed entry. An isolated copy under `.verify/fourth-check` generated `/fourth-demo` after modifying only `src/businesses/entries.ts` (removed after check).
- `python3 -m http.server 4173 --bind 127.0.0.1 --directory out` + `npm run smoke` passed the Open Door showcase, distinct `data-palette` / `data-face` / `data-hero` / `data-frame` markers on all three business pages, zero `mailto:` links, and HTTP 404 on `/unknown-demo/`.
- Playwright Chromium (`PLAYWRIGHT_BROWSERS_PATH=.verify/browsers`) passed all 20 layout and tap-target checks (`4 routes × 5 widths: 320, 360, 390, 768, 1440`) with zero horizontal overflow, zero page errors, and all interactive targets `≥ 44px` tall.
- Chromium keyboard Tab reached all 8 links on `/` (including `/petal-part/`, `/moss-kettle/`, `/small-sprocket/`) and all 4 links on each business page with a `3px solid` outline. Minimum measured visible text contrast was `4.79:1` on `/` (`<h3>` card title on blush tint), `6.11:1` on `/petal-part/`, `6.77:1` on `/moss-kettle/`, and `5.83:1` on `/small-sprocket/`. All business pages rendered `"Fictional business demo"` and inquiry sections rendered `"Demo only — no message will be sent."`
- Markdown link check verified all 20 relative links across 10 repository `.md` files resolved.

### Phase 5 review corrections

- `npm test`: **PASS**, 6/6. Reserved slugs `404` and `500` report a `slug` error, while `shop-404` remains valid. A populated gallery with `imagery: 'none'` reports a `gallery` error; a gallery with artwork and an entry with neither gallery nor artwork both validate.
- `npm run lint`, `npm run typecheck`, and `NEXT_TELEMETRY_DISABLED=1 npm run build`: **PASS**. The static build exported the showcase, all three businesses, and `out/404.html`, with no prototype or reference directories.
- `npm run smoke` against the fresh static export on loopback: **PASS**. The showcase, salon, café, and repair shop returned HTTP 200 and passed content checks; the unknown route returned HTTP 404.

Lesson: Validate reserved route names and dependencies between configuration fields before export so invalid entries cannot become dead links or silently lose content.

### Scroll visibility and card feedback

- Removed scroll-triggered hiding from the shared layout. Demo cards keep their previews and labels stationary; the link arrow brightens on pointer hover.
- `npm run lint`, `npm run typecheck`, `npm test` (6/6), `npm run build`, and `npm run smoke` passed. Chromium confirmed sections are visible before scrolling and the café link opens with Enter at 1280px and a tap at 320px.

Lesson: Keep reading content visible on first paint and confine hover feedback to the link that explains the action.

### Showcase headline and demo press feedback

- The homepage headline types in once without shifting the layout. Demo previews respond to hover and press without delaying navigation. Reduced motion shows the complete headline immediately and uses a background change instead of a press transform.
- Build, lint, type-check, all six tests, and route smoke checks passed. Chromium verified the progressive reveal, preview press states, navigation, and the reduced-motion alternative at 320px and 1280px.
