# TODO - Add Clerk to Next.js App Router

- [x] Install `@clerk/nextjs`
- [x] Create `proxy.ts` using `clerkMiddleware()` and add `matcher` (including `/__clerk/:path*`)

- [x] Wrap the app in `ClerkProvider` inside `app/layout.tsx` (<ClerkProvider> within `<body>`)

- [x] Add auth UI using `Show`, `SignInButton`, `SignUpButton`, `UserButton` (no deprecated components)

- [x] Verify by running dev server and testing sign up/sign in
