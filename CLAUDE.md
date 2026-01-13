# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev          # Start development server (http://localhost:3000)
pnpm build        # Production build
pnpm start        # Start production server
pnpm lint         # Run ESLint
```

## Architecture

This is a Next.js 14 App Router application with Appwrite as the backend database and authentication provider.

### Tech Stack
- **Framework**: Next.js 14 with App Router
- **Backend**: Hono (REST API framework) running on Next.js API routes
- **Database/Auth**: Appwrite (node-appwrite SDK)
- **State Management**: TanStack React Query
- **UI**: Tailwind CSS + shadcn/ui (New York style)
- **Forms**: React Hook Form + Zod validation

### Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Auth route group (sign-in, sign-up)
│   ├── (dashboard)/       # Main app with sidebar layout
│   ├── (standalone)/      # Full-page layouts (settings, workspace creation)
│   └── api/[[...route]]/  # Hono API catch-all route
├── features/              # Feature-based modules
├── components/            # Shared React components
├── lib/                   # Core utilities
└── hooks/                 # Shared React hooks
```

### Feature Module Pattern

Each feature in `src/features/` follows this structure:
```
features/[feature]/
├── api/           # React Query hooks (use-get-*, use-create-*, etc.)
├── components/    # Feature-specific UI components
├── hooks/         # Feature-specific hooks
├── server/        # Hono route handlers
├── schemas.ts     # Zod validation schemas
└── types.ts       # TypeScript types
```

Features: `auth`, `workspaces`, `projects`, `tasks`, `members`, `events`, `createEvents`, `inputscenario`, `pricing`

### API Layer

- **Route definition**: `src/app/api/[[...route]]/route.ts` - Hono app with all feature routes mounted
- **Type-safe client**: `src/lib/rpc.ts` exports a typed Hono client for frontend use
- **Session middleware**: `src/lib/session-middleware.ts` - Hono middleware that validates Appwrite session and injects `user`, `databases`, `storage`, `account` into context
- **API hooks pattern**: Feature API hooks use TanStack Query with the typed RPC client

### Authentication

- Cookie-based sessions using Appwrite
- Session cookie name defined in `src/features/auth/constants.ts` as `AUTH_COOKIE`
- Two client types in `src/lib/appwrite.ts`:
  - `createSessionClient()` - For authenticated user requests (uses cookie)
  - `createAdminClient()` - For server-side admin operations (uses API key)

### Environment Variables

Required in `.env.local`:
- `NEXT_PUBLIC_APPWRITE_ENDPOINT` - Appwrite API endpoint
- `NEXT_PUBLIC_APPWRITE_PROJECT` - Appwrite project ID
- `NEXT_APPWRITE_KEY` - Appwrite API key (server-side only)
- `NEXT_PUBLIC_APP_URL` - Application URL for RPC client
- Various `NEXT_PUBLIC_APPWRITE_*_ID` values for database collections (defined in `src/config.ts`)

### Path Aliases

`@/*` maps to `./src/*` (configured in tsconfig.json)

### UI Components

shadcn/ui components are configured via `components.json`:
- Style: New York
- Components path: `@/components/ui`
- Utils path: `@/lib/utils`
