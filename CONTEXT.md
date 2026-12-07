# Workspace map and gates

## Inputs

- [Project context](docs/project-context.md) defines purpose and boundaries.
- [Requirements](docs/requirements.md) owns demo scope and acceptance criteria.
- [Decisions](docs/decisions.md) owns architectural rationale.
- [Implementation](docs/implementation.md) owns phase order, status, and verification evidence.

## Process and outputs

Maintain project context in [docs](docs/CONTEXT.md) and application code in [src](src/CONTEXT.md). Maintain local setup and preview instructions in [README.md](README.md).

## Check

At each phase, run its gate and record the commands and observed results in the implementation log. Continue automatically after a pass. Fix and rerun a failed gate; stop only on an unresolved blocker or significant scope decision.
