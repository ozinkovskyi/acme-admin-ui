# acme-admin-ui

Internal admin dashboard for the Acme Workflow platform. React 18 + Vite + Tailwind. Consumes BOTH the REST API (via api-gateway) and the GraphQL API (via workflows-engine).

## Architecture

```
admin user → acme-admin-ui ──REST──► acme-api-gateway
                          ──GraphQL──► acme-workflows-engine
```

Internal-only — locked behind SSO at the load balancer. No public access.

## Quickstart

```bash
pnpm install
pnpm dev    # http://localhost:5173
```

Required env (in `.env.local`):
- `VITE_API_BASE_URL` — defaults to `http://localhost:3000`
- `VITE_GRAPHQL_URL` — defaults to `http://localhost:4003/graphql`
- `VITE_SSO_URL` — auth provider (e.g. Okta)

## Docs

- [Component library](./docs/component-library.md) — Table, Modal, Button primitives
- [State management](./docs/state-management.md) — TanStack Query for REST, Apollo Client for GraphQL

Full platform docs: [acme-docs](https://github.com/ozinkovskyi/acme-docs)
