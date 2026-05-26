# Component library

Internal primitives live in `src/components/`. The library is deliberately tiny — we don't need every Radix primitive, we need just enough to ship admin screens fast.

## Inventory

| Component | Purpose |
|---|---|
| `Button` | Primary / secondary / danger variants. Disabled state. |
| `Table` (future) | Sortable, virtualized for >100 rows |
| `Modal` (future) | Built on Radix Dialog, with focus trap |
| `Toast` (future) | Stacking notifications, auto-dismiss |

## Adding a component

1. New file `src/components/<Name>.tsx`. Default-export the component; named-export the props interface.
2. Tailwind for styles. NO css-in-js. NO scoped CSS files unless absolutely necessary.
3. Forward `className` so callers can adjust spacing/margin without us pre-deciding.
4. No DOM ids — use refs if you need to address elements programmatically.

## Why not Radix UI directly?

We use Radix for behavior (a11y, focus trap, escape-to-close), wrapped in our own component for styling consistency. The wrapping layer means a theme change or a Radix major upgrade is a one-file edit, not 50.

## Keyboard shortcuts (planned)

- `g w` — go to Workflows
- `g u` — go to Users
- `n` — new workflow (when on Workflows page)

Not yet implemented; planned for next sprint.
