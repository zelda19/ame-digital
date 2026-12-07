# Application contract

## Inputs

Read the [demo requirements](../docs/requirements.md), the current phase in the [implementation log](../docs/implementation.md), and the code in the affected area.

## Process and outputs

- [app](app/) owns the demo index, shared business route, and global styles.
- [components](components/) owns reusable business-page sections.
- [businesses](businesses/) owns the shared TypeScript contract and business configurations. Keep business-specific copy and variant selections here.

## Check

Run the current phase gate and record observed results in the implementation log. Check that adding a configuration requires no shared UI changes, the predefined options are respected, and invalid or missing required fields are detected.
