# ChatApp Monorepo

WhatsApp-style mobile chat app.

- `apps/mobile` — React Native (Expo) app, built via EAS Build
- `apps/backend` — Node.js/Express + Socket.io API, Prisma ORM, PostgreSQL, deployed on Railway
- `packages/shared` — Shared TypeScript types used by both mobile and backend

## Module 1 — What's included

- Monorepo wired with npm workspaces
- Backend skeleton: Express app, health check route, Prisma schema (User, Otp models to start), env config loader
- Mobile skeleton: Expo TS app, navigation stub, folder structure for all future modules
- Shared types package
- GitHub Actions workflow that deploys `apps/backend` to Railway on push to `main`
- `.env.example` files for both apps

## Local setup

### 1. Install dependencies (from repo root)
```bash
npm install
```

### 2. Backend
```bash
cp apps/backend/.env.example apps/backend/.env
# fill in DATABASE_URL (Railway Postgres connection string, or a local Postgres instance)
npm run db:migrate
npm run dev:backend
```
Backend runs on `http://localhost:4000` by default. Health check: `GET /health`.

### 3. Mobile
```bash
cp apps/mobile/.env.example apps/mobile/.env
# set EXPO_PUBLIC_API_URL to your backend URL (use your machine's LAN IP for physical device testing)
npm run dev:mobile
```
This opens the Expo dev tools. Scan the QR with Expo Go, or press `a`/`i` for emulator.

> Note: Because we'll be adding native modules (Agora, secure storage, etc.) in later modules, we'll switch to an **EAS Dev Client** build instead of plain Expo Go once we hit the Calling module. Flagging now so it's not a surprise later.

## Deploying the backend (Railway)

1. Create a new Railway project, add a **PostgreSQL** plugin.
2. Create a new service from this GitHub repo, root directory `apps/backend`.
3. Set environment variables in Railway (see `apps/backend/.env.example` for the list).
4. Copy the Railway `DATABASE_URL` into your GitHub repo secrets as `RAILWAY_DATABASE_URL` (used by CI for running migrations) and set `RAILWAY_TOKEN` + `RAILWAY_SERVICE_ID` as secrets for the deploy action in `.github/workflows/backend-deploy.yml`.
5. Push to `main` — GitHub Actions will build and trigger a Railway deploy automatically.

## Building the mobile app (EAS)

```bash
cd apps/mobile
npx eas login
npx eas build:configure
npx eas build --profile development --platform android   # or ios
```

## Next module

Module 2: Authentication (Phone/Email + OTP, secure token storage, password-manager-friendly inputs, account recovery).
