# Ame Digital Modernist Storefront Implementation Plan

## Goal Description
Rebuild the Ame Digital homepage (`/`) on `feature/storefront-redesign` from the existing demo-template layout into the approved **Modernist ("Swiss Grid & Technical Specimen")** independent web studio storefront.

### How the Modernist Concept Works
The Modernist direction treats Ame Digital as a precision web engineering practice rather than a generic template showcase:
1. **Strict 12-column Swiss Grid & Hairline Architecture:** Every section aligns to a 12-column grid separated by crisp `1px` hairlines (`rgba(17, 18, 20, 0.14)`). Depth comes from proportion, alignment, and one calm neutral step (`#FAFAFA` ground → `#F0F1F2` concrete specimen mat), eliminating nested cards, colored stage boxes, drop shadows, and category pills.
2. **Functional 3-Voice Typography:** `Space Grotesk` (`500`/`600`) for architectural display headings, `IBM Plex Sans` (`400`/`500`) for clear business copy, and `IBM Plex Mono` (`400`/`500`, `tabular-nums`) strictly for real technical metadata (live routes like `/moss-kettle/`, viewport dimensions `1200×760` and `390×780`, and step indices).
3. **Disciplined Palette with One Accent:** Gallery White (`#FAFAFA`), Cool Concrete (`#F0F1F2`), True Graphite (`#111214`), Secondary Slate (`#44474D`), Muted (`#6A6E75`), and **International Signal Vermilion (`#D9381E`)** reserved solely for the primary CTA, active indicator, and subtle link underlines.
4. **Master-Detail Live Specimen (Zero Duplication):** Replaces the old duplicated Hero + Card Grid with a single interactive specimen: a hairline-bordered project table on the left and a dual-viewport stage on the right displaying the authentic desktop and mobile screenshots side by side (no fake browser dots or device bezels), with progressive disclosure (`<details>`) for layout pattern, modules built, and sample hours.
5. **Grouped Capabilities, Process Matrix & Direct Contact:** Capabilities sit in a clean 4-column specification table with a collapsible standard baseline; the 4-step workflow and local pilot preview are unified into one hairline matrix; and the inquiry composer sits cleanly inside the same 12-column grid with active-only contact channels.

```mermaid
flowchart TD
    A["Minimal Top Bar<br/>Ame Digital · Nav · Single Primary CTA"] --> B["12-Col Swiss Hero<br/>3-Col Studio Rail + 9-Col Display Statement<br/>+ 4-Route Quick-Jump Strip"]
    B --> C["#work: Master-Detail Specimen<br/>Project Table ↔ Dual Desktop + Mobile Stage<br/>+ Collapsible Technical Breakdown"]
    C --> D["#services: Capability Specification Table<br/>3 Scopes + Collapsible Baseline"]
    D --> E["#process: 4-Step Hairline Matrix<br/>+ Inline Free Local Pilot Terms"]
    E --> F["#contact: 12-Col Inquiry Desk<br/>3-Item Prep List + Live Message Composer"]
```

---

## User Review Required

> [!IMPORTANT]
> **Typography loading strategy:** The Modernist concept uses `Space Grotesk`, `IBM Plex Sans`, and `IBM Plex Mono`. Because `next build` runs inside an offline sandbox where `next/font/google` cannot fetch remote fonts at build time, the plan loads these three families via a Google Fonts `<link>` in `src/app/layout.tsx` (with `display=swap` and clean system fallbacks), while preserving the existing local `P052` and `Inter` files in `public/fonts/` for the four business demo pages and `scripts/smoke.mjs`. Let me know if you prefer self-hosting `.woff2` files in `public/fonts/` instead.

> [!NOTE]
> **Cleanup of throwaway and unused files:** Once we implement the Modernist storefront in production, the plan removes the temporary `src/app/prototypes/` route and the superseded homepage components (`HeroShowcase.tsx`, `ExamplesShowcase.tsx`). All four business demo routes (`/moss-kettle/`, `/bantay-paws/`, `/petal-part/`, `/small-sprocket/`) and their shared components (`BusinessPage.tsx`, `DemoInquiry.tsx`, `StandardServiceList.tsx`) remain 100% untouched.

---

## Open Questions

1. **Unused `StorefrontMotionReel.tsx`:** `src/components/StorefrontMotionReel.tsx` (942 lines) is currently not imported anywhere. Should we leave it untouched on this branch or remove it during cleanup?
2. **Hero quick-jump strip behavior:** Clicking a business in the hero's 4-route index strip (`01 Moss & Kettle`, `02 Bantay Paws`, etc.) currently scrolls to `#work` and activates that project in the Master-Detail specimen. Would you prefer that behavior, or should clicking it navigate directly to `/<slug>/`?

---

## Proposed Changes

### Styling & Fonts

#### [MODIFY] [layout.tsx](file:///home/ame/startup-repo/ame-digital/src/app/layout.tsx)
- Add Google Fonts stylesheet links for `Space Grotesk`, `IBM Plex Sans`, and `IBM Plex Mono` (with `preconnect` hints) for the Modernist storefront.
- Update page `<title>` and `<meta name="description">` to reflect the independent studio positioning.

#### [NEW] [storefront.css](file:///home/ame/startup-repo/ame-digital/src/app/storefront.css)
- Create a dedicated, scoped stylesheet (`.storefront`) for the Modernist homepage so it never collides with `.business-page` rules in `globals.css`.
- Define Modernist design tokens on a strict 4px spacing scale:
  ```css
  .storefront {
    --sf-bg: #fafafa;
    --sf-panel: #f0f1f2;
    --sf-surface: #ffffff;
    --sf-ink: #111214;
    --sf-secondary: #44474d;
    --sf-muted: #6a6e75;
    --sf-accent: #d9381e;
    --sf-accent-hover: #b82c15;
    --sf-rule: rgb(17 18 20 / 14%);
    --sf-display: "Space Grotesk", "Inter", system-ui, sans-serif;
    --sf-sans: "IBM Plex Sans", "Inter", system-ui, sans-serif;
    --sf-mono: "IBM Plex Mono", ui-monospace, monospace;
  }
  ```
- Include subtle, purposeful motion:
  - Single short opacity/translate reveal on hero display text (`220ms cubic-bezier(0.23, 1, 0.32, 1)`).
  - Clean `180ms` opacity transition when switching active specimens in `#work`.
  - Crisp `140ms` color/background transitions on controls and active `scale(0.98)` press feedback.
  - Full `@media (prefers-reduced-motion: reduce)` override removing transforms and transitions.
- Theme browser surfaces (`::selection`, `:focus-visible`, `caret-color`, `tabular-nums`).

#### [MODIFY] [globals.css](file:///home/ame/startup-repo/ame-digital/src/app/globals.css)
- Remove obsolete old homepage-only rules (`.site-head`, `.site-hero`, `.hero-showcase`, `.stage`, `.work-showcase`, `.work-card`, `.services-section`, `.process-grid`, `.pilot-card`, `.contact`, `.site-foot`) while keeping all shared base styles and every `.business-page` / `.demo-bar` / `.visit-grid` / `.inquiry-panel` / `.gallery` rule intact so all four demo routes render identically.

---

### Storefront Copy & Configuration

#### [MODIFY] [site.ts](file:///home/ame/startup-repo/ame-digital/src/config/site.ts)
- Tighten service descriptions, process step descriptions, and pilot offer copy so every line is concrete, business-focused, and free of repetition (preserving zero `₱` pricing on the homepage and zero em dashes).

---

### Storefront Components & Page

#### [NEW] [StorefrontShowcase.tsx](file:///home/ame/startup-repo/ame-digital/src/components/StorefrontShowcase.tsx)
- Client component coordinating the interactive **Hero 4-route index strip** and the **Master-Detail Live Project Specimen** (`#work`).
- Features:
  - Accessible `role="tablist"` / `role="tabpanel"` selector with keyboard navigation (`ArrowUp` / `ArrowDown` / `Home` / `End`).
  - Simultaneous authentic desktop (`1200×760`) and mobile (`390×780`) screenshots on the `#F0F1F2` specimen mat with `1px` hairlines—zero fake browser dots, zero category pills.
  - Progressive disclosure via native `<details>` (*"Technical & content breakdown"*) showing layout pattern, built modules, and sample schedule.
  - Direct `Open live route →` link to `/<slug>/`.

#### [MODIFY] [ContactInquiry.tsx](file:///home/ame/startup-repo/ame-digital/src/components/ContactInquiry.tsx)
- Restyle into the Modernist sharp-bordered (`2px` radius) inquiry box matching `.storefront` tokens.
- Keep all interactive message preview, clipboard copy (`Copy inquiry message`), `aria-live="polite"` status feedback, and conditional live channel links (`messengerUrl`, `phone`, `email`) when configured in `siteConfig`.
- Omit dead/unlinked social icon placeholders completely.

#### [MODIFY] [page.tsx](file:///home/ame/startup-repo/ame-digital/src/app/page.tsx)
- Rebuild the homepage using the Modernist 5-band architecture:
  1. **Header**: `Ame Digital` + `San Mateo, Rizal` on left; `Work`, `Services`, `Process` + single primary CTA (`Request a free preview` → `#contact`) on right.
  2. **Hero + `#work` Showcase**: Rendered via `StorefrontShowcase` with the 12-column Swiss hero (3-col studio rail + 9-col display statement + 4-route index strip) flowing directly into the Master-Detail specimen.
  3. **Services (`#services`)**: 4-column hairline capability specification table + collapsible *"Standard baseline included in every build"*.
  4. **Process & Local Pilot (`#process`)**: 4-column hairline process matrix (`01`–`04`) + inline free local pilot terms strip.
  5. **Contact (`#contact`)**: 12-column grid pairing the 3-item prep list (`01 / Offerings`, `02 / Location`, `03 / Inquiries`) and active-only contact links with `ContactInquiry`.
  6. **Footer**: Minimal single-row hairline footer noting that the four demos are interactive fictional builds.

#### [DELETE] Throwaway & Superseded Files
- Delete `src/app/prototypes/` (`page.tsx`, `PrototypeSwitcher.tsx`, `EditorialConcept.tsx`, `ModernistConcept.tsx`, `StudioConcept.tsx`, `prototypes.css`, `types.ts`).
- Delete superseded `src/components/HeroShowcase.tsx` and `src/components/ExamplesShowcase.tsx`.

---

### Verification & Smoke Checks

#### [MODIFY] [smoke.mjs](file:///home/ame/startup-repo/ame-digital/scripts/smoke.mjs)
- Update the homepage text assertions to match the new Modernist headings/CTAs (`Ame Digital`, `Request a free preview`, `Copy inquiry message`, etc.) while keeping all checks for:
  - Zero `₱` pricing on homepage
  - Zero em dashes (`—`) on homepage and all 4 demos
  - All 8 preview PNGs (`/previews/*-{desktop,mobile}.png`)
  - All 3 local fonts (`/fonts/inter-var.woff`, `/fonts/p052-roman.woff`, `/fonts/p052-italic.woff`)
  - All 4 business demo routes and their `data-*` attributes
  - 404 behavior on unknown routes

---

## Verification Plan

### Automated Tests
Run the full verification suite on `feature/storefront-redesign`:
```sh
npm run lint
npm run typecheck
npm test
npm run build
```
And verify the generated static HTML in `out/index.html` and all four `out/<slug>/index.html` files for zero em dashes, zero `₱` on `/`, and valid asset links.

### Manual Verification
1. Start the local preview (`npm run dev -- --hostname 127.0.0.1` or `python3 -m http.server 4173 --bind 127.0.0.1 --directory out`) and run `npm run smoke` in a terminal with local port access.
2. Inspect `/` at desktop (`1440×900`) and mobile (`390×844`):
   - Verify 12-column Swiss alignment, single Signal Vermilion accent, consistent typography, and zero horizontal overflow.
   - Click each project in the Hero index strip and Master-Detail selector; verify desktop + mobile screenshots swap cleanly and `<details>` expands smoothly.
   - Test `Copy inquiry message` in `#contact` and verify clipboard + status message updates.
   - Toggle `prefers-reduced-motion: reduce` in browser DevTools and verify motion is disabled.
3. Open `/moss-kettle/`, `/bantay-paws/`, `/petal-part/`, and `/small-sprocket/` to confirm zero visual or functional regressions on the four demo routes.



 How the Modernist concept was put together
  
  Instead of layering boxes, colored stages, and decorative pills over the content, the Modernist direction builds the entire storefront on a 12-column Swiss grid with 1px hairlines (#FAFAFA ground,     
  #F0F1F2 concrete specimen mat, #111214 graphite ink, and a single Signal Vermilion #D9381E accent). It pairs Space Grotesk (headings), IBM Plex Sans (body), and IBM Plex Mono (real routes, dimensions, 
  and step indices), and replaces the old duplicated hero + card grid with a single master-detail specimen that shows each project's real desktop and mobile screenshots side by side.
  
  Decisions to confirm before I start coding
  
  1. Fonts: Load Space Grotesk, IBM Plex Sans, and IBM Plex Mono via Google Fonts <link> in layout.tsx (keeps offline next build working while preserving local P052/Inter for the four demo pages), or do 
  you want to self-host .woff2 files in public/fonts/ later?
  2. Hero 4-route strip: Should clicking a project in the hero's 4-route index strip scroll down to #work and select it in the specimen (as in the prototype), or open /<slug>/ directly?
  3. Unused StorefrontMotionReel.tsx: Keep it untouched on this branch or remove it during cleanup?
  