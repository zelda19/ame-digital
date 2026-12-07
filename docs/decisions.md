# Architecture decisions

## ADR-001: Keep demo context with the application

**Status:** Accepted.

The repository owns demo documentation and implementation. The startup vault owns startup strategy. Keeping build inputs and routine coding context local avoids a dependency on private notes. Using the vault for both strategy and implementation was rejected.

## ADR-002: Share the route and page sections

**Status:** Accepted.

Use one business route and reusable page sections fed by configurations under a shared TypeScript contract. Duplicating pages for each business was rejected: an additional business should require data, not a new route or UI component.

## ADR-003: Drive distinct visual identities from predefined variants without fake contact actions

**Status:** Accepted.

Express each business’s visual character through closed schema enums (`palette`, `typography`, `heroTone`, `frame`, `imagery`) and optional data sections (`offerings`, `gallery`) rather than industry-specific component branches. Replace pretend `mailto:` links with in-page inquiry preparation and consistent `"Demo only — no message will be sent."` notices so visitors are never routed into an email client for a fictional demo.
