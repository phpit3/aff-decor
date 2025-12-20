# Authentication Implementation Plan

**Date**: 2025-12-20
**Status**: Ready for Implementation
**Estimated Effort**: 2-3 days

## Overview

Implement email/password authentication for Goc Decor using Better Auth + PostgreSQL + Prisma. Single user role, optional email verification, password reset flow included.

## Technical Stack

- **Auth Library**: Better Auth (v1.x)
- **Database**: PostgreSQL + Prisma ORM
- **Framework**: Next.js 16 App Router
- **Styling**: Tailwind CSS (teal brand palette)

## Architecture Decisions

1. **Better Auth over NextAuth** - Simpler API, TypeScript-first, better DX
2. **Defense-in-depth** - Middleware + layout-level protection
3. **Hybrid sessions** - Cookie-based with memory caching
4. **Mobile-first UI** - 48px touch targets, accessible forms

## Phase Summary

| Phase | Focus | Deliverables |
|-------|-------|--------------|
| 1 | Setup Infrastructure | Deps, DB schema, auth config |
| 2 | Auth API | API routes, handlers, session mgmt |
| 3 | Auth UI | Login/Signup/Reset forms |
| 4 | Route Protection | Middleware, layout guards |

## File Structure

```
lib/
  auth.ts              # Server auth config
  auth-client.ts       # Client hook
app/
  api/auth/[...all]/route.ts
  (auth)/
    login/page.tsx
    signup/page.tsx
    forgot-password/page.tsx
    reset-password/page.tsx
    layout.tsx
components/auth/
  LoginForm.tsx
  SignupForm.tsx
  ForgotPasswordForm.tsx
  ResetPasswordForm.tsx
  AuthInput.tsx        # Shared input component
middleware.ts
prisma/schema.prisma
```

## Success Criteria

- [ ] User can register with email/password
- [ ] User can login/logout
- [ ] User can reset forgotten password
- [ ] Protected routes redirect to login
- [ ] Mobile-friendly UI matching brand design
- [ ] No TypeScript errors, linting passes

## Dependencies to Install

```bash
npm install better-auth @prisma/client
npm install -D prisma
```

## References

- [Better Auth Docs](https://www.better-auth.com/docs)
- Design: Teal palette (#177F9A primary)
- Existing UI: `components/ui/button.tsx`, `globals.css`

---

**Next**: See `phase-01-setup-infrastructure.md`
