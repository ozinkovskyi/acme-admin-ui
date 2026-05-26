# State management

We use TWO clients depending on which backend a screen talks to:

| Backend | Client | Reason |
|---|---|---|
| REST (api-gateway, /v1/*) | TanStack Query + axios | Simple resource queries; query-key cache invalidation |
| GraphQL (workflows-engine) | Apollo Client | Field-level cache; subscription support for live run updates |

## Why both?

The api-gateway exposes REST per the public contract. The workflows-engine speaks GraphQL because admin screens need flexible introspection (custom fields, custom filters, batched fetches). Forcing one client on both would mean either:

- All REST: lose GraphQL's batched-query efficiency on workflow list views.
- All GraphQL: build a GraphQL wrapper around the gateway's REST, which would be a thin pass-through that adds latency.

The cost of two clients is one extra dep + small mental model bump. Acceptable.

## Auth

Both clients read the SSO token from `localStorage.acme_admin_token` and attach it as `Authorization: Bearer <token>`. The token is refreshed by a separate effect that watches expiry; UI components don't manage auth state.

## Cache invalidation

- **REST**: `queryClient.invalidateQueries(['users','me'])` after a mutation.
- **GraphQL**: Apollo's automatic cache normalization handles most cases; for cross-cutting invalidations, use `cache.evict({ id: 'Workflow:wf_123' })`.

## Error handling

- Network failures: TanStack Query retries 2× with exponential backoff; Apollo retries 0× (mutations are rarely safe to retry blindly).
- HTTP 401: redirect to SSO. We don't try to refresh tokens client-side — that's the SSO provider's job.
- HTTP 5xx: surface a toast, log to Sentry, link to the request id.

## Live updates

GraphQL subscriptions over WebSocket are wired but rarely used. The one current use is the workflow-run-detail screen, which subscribes to `workflowRunUpdated(workflowId)` for streaming step status. Future: same for billing webhooks landing.
