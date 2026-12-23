# Auth Conventions

- Better Auth config lives in `packages/auth/src/auth.ts`, with shared utilities in `packages/auth/src/tanstack/*`.
- In components, read auth data with `useAuth` or `useAuthSuspense` from `packages/auth/src/tanstack/hooks.ts`. In loaders and `beforeLoad`, read `authQueryOptions` through `context.queryClient`, following `apps/web/src/routes/_auth/route.tsx`.
- Put protected routes under `apps/web/src/routes/_auth/` and guest-only routes (login, signup) under `apps/web/src/routes/_guest/`.
- Route guards only protect navigation, and server functions are directly callable over HTTP. Every server function that requires auth must apply `authMiddleware` or `freshAuthMiddleware` from `packages/auth/src/tanstack/middleware.ts`, even when called from a protected route.
- Default to `authMiddleware`, which accepts cached session state. Use `freshAuthMiddleware` for destructive or security-sensitive operations.
- Take the user from middleware context, never from client input.
