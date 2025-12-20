# Simple Auth Plan (Login + Signup)

**Date**: 2025-12-20
**Status**: Completed
**Completed**: 2025-12-20

## Overview

Minimal auth with external API. No Next.js backend.

## Architecture

```
[Login/Signup Form] → POST → [Your API] → Sets httpOnly cookie
```

## API Endpoints (Your Backend)

| Endpoint | Method | Body | Response |
|----------|--------|------|----------|
| `/auth/login` | POST | `{email, password}` | Sets cookie, returns user |
| `/auth/register` | POST | `{email, password, name}` | Sets cookie, returns user |

## Files to Create

```
lib/
  api.ts                    # API client with base URL
  auth-context.tsx          # Simple auth context (user state)

app/
  (auth)/
    login/page.tsx          # Login page
    signup/page.tsx         # Signup page
    layout.tsx              # Auth pages layout

components/auth/
  LoginForm.tsx             # Login form
  SignupForm.tsx            # Signup form
  HeaderAuth.tsx            # Login/Signup buttons OR User avatar menu
```

## Header Changes

Update `HomePage.tsx` navigation to include:
- **Logged out**: Login | Sign Up buttons
- **Logged in**: User avatar dropdown with logout

## Environment

```env
NEXT_PUBLIC_API_URL=https://your-api.com
```

## Success Criteria

- [x] User can signup via form
- [x] User can login via form
- [x] Cookie set by API persists session
- [x] UI matches brand design
- [x] Header shows Login/SignUp or User avatar
