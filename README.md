<p align="center">
  <img src="src/assets/svg/logo.svg" width="300" alt="HANA Portfolio Logo" />
</p>

# HANA Portfolio [Frontend Services]

A modern, responsive personal portfolio built with **React 19**, **Vite**, **TypeScript**, **HeroUI**, **Tailwind CSS v4**, and an **Express 5 BFF (Backend-for-Frontend)** server.

### Live Preview -> [HANA Portfolio](https://portfolio.hana-ci.com/dickyherlambang)

## Architecture Overview

This project combines a Vite + React single-page application (`src/`) with an Express 5 BFF server (`server/`):

- **Frontend (`src/`)**: React 19 SPA using React Router DOM, TanStack Query for server state, HeroUI + Tailwind CSS v4 for styling, and Cloudflare Turnstile (`@marsidev/react-turnstile`) on the contact form.
- **BFF Server (`server/`)**: Serves the compiled frontend bundle (`dist/`), exposes health and `/api/v1/*` endpoints under a configurable base path, and proxies API requests to the upstream backend service (`EXPRESS_APP_REMOTE_URL`) with server-side API key injection (`x-hana-key`) and Pino structured logging.

## Features

- API-driven **Experience**, **Experience Details Modal**, and **Projects** sections
- Interactive **Contact Modal** with client-side validation and Cloudflare Turnstile verification
- Dark-themed, responsive layout with scroll-spy sidebar navigation
- Subpath deployment support (e.g. `/dickyherlambang/`) via `VITE_BASE_PATH` and `EXPRESS_APP_BASE_PATH`
- Custom 404 fallback page (`NotFound`)
- Unit and route tests across both frontend and BFF server

## Tech Stack

- **Frontend**: React 19, Vite 8, TypeScript, Tailwind CSS v4, HeroUI (`@heroui/react`), TanStack Query, React Router DOM, React Icons, Lucide React, Cloudflare Turnstile
- **BFF Server**: Express 5, TypeScript, Pino (`pino`, `pino-http`, `pino-pretty`), CORS, dotenv
- **Testing & Quality**: Vitest, Testing Library, Supertest, ESLint, Prettier
- **Infrastructure**: Docker (Node 26 Alpine multi-stage builds), Docker Compose, Docker Swarm, Traefik, PostgreSQL, Redis

## Project Structure

```text
.
├── Dockerfile/
│   ├── Dockerfile.hana-portfolio.prod    # Production multi-stage image
│   └── Dockerfile.hana-portfolio.sit     # SIT multi-stage image
├── module/
│   ├── bash/docker-build-info.sh         # CI Telegram build notification script
│   ├── db/                               # PostgreSQL backup files for SIT init
│   ├── instance/init-user-db.sh          # PostgreSQL DB/user bootstrap script
│   └── redis/config.conf                 # Redis configuration for SIT swarm
├── public/
│   └── assets/                           # Public static assets (project icons)
├── server/                               # Express 5 BFF & static SPA server
│   ├── src/
│   │   ├── constants/                    # App constants & test fixtures
│   │   ├── interface/                    # Request/response TypeScript interfaces
│   │   ├── lib/
│   │   │   ├── config/                   # Env & Docker secret configuration
│   │   │   ├── pino/                     # Pino logger setup
│   │   │   ├── wrapper/                  # Custom error wrapper (nvErrorWrapper)
│   │   │   └── helper.ts                 # Error formatting & body-parser helpers
│   │   ├── routes/                       # /api/v1/contact, /experience, /project + tests
│   │   ├── services/                     # Upstream API client (hnApiFetch) + tests
│   │   ├── app.ts                        # Express app, middleware, SPA fallback & error handler
│   │   └── server.ts                     # HTTP server entrypoint
│   ├── eslint.config.mts
│   ├── package.json
│   ├── tsconfig.json
│   └── vitest.config.ts
├── src/                                  # React SPA source
│   ├── assets/                           # Bundled PNG/SVG assets
│   ├── components/
│   │   ├── layout/                       # Sidebar, Modal, Skeleton, NotFound + tests
│   │   └── sections/                     # About, Experience, Project
│   ├── constants/                        # UI strings, env bindings, nav items, API constants
│   ├── hooks/
│   │   ├── request/                      # TanStack Query & mutation hooks
│   │   └── ui/                           # Active section scroll-spy hook
│   ├── interfaces/                       # API TypeScript interfaces
│   ├── services/
│   │   ├── nvApi/                        # Fetch wrappers & tests
│   │   ├── nvServices/                   # React Query hooks & tests
│   │   ├── axiosConfig.ts
│   │   └── helper.ts                     # Base-path asset resolver
│   ├── types/                            # Shared frontend types
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── docker-compose.yml                    # Local SIT container setup with Traefik labels
├── docker-swarm.yaml                     # Full SIT Swarm stack (Traefik, Postgres, Redis, FE)
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── vitest.config.ts
```

## Environment Configuration

Frontend (`VITE_*`) and BFF (`EXPRESS_*`) environment variables are configured via `.env*` files (see `.env.sit` and `server/.env.sit` as references).

| Variable | Scope | Description |
| --- | --- | --- |
| `VITE_APP_NAME` | Frontend | Application display name |
| `VITE_BASE_URL` | Frontend | Base URL of the frontend app |
| `VITE_BASE_PATH` | Frontend | Subpath for Vite `base` and React Router `basename` (e.g. `/dickyherlambang/`) |
| `VITE_API_URL` | Frontend (Vite dev proxy) | BFF proxy target host |
| `VITE_API_BASE_PATH` | Frontend | Base path prefix for `/api/v1` requests |
| `VITE_BACKEND_PORT` | Frontend (Vite dev proxy) | BFF port proxied during `vite` dev server |
| `VITE_PORT` | Frontend (Vite dev server) | Port for Vite dev server (default `3000`) |
| `VITE_TURNSTILE_SITE_KEY` | Frontend | Cloudflare Turnstile public site key |
| `EXPRESS_APP_NAME` | Server | Express service identifier |
| `EXPRESS_APP_API_KEY` | Server | Upstream API key (`x-hana-key` header); overridden by `/run/secrets/hana_portfolio_api_key` in production |
| `EXPRESS_APP_BASE_PATH` | Server | Mount prefix for static files, SPA fallback, and `/api/v1` routes |
| `EXPRESS_APP_ORIGINS` | Server | Comma-separated allowed CORS origins |
| `EXPRESS_APP_REMOTE_URL` | Server | Upstream backend API base URL (`hana-portfolio-be`) |
| `EXPRESS_APP_PORT` | Server | Port the Express server listens on (e.g. `3001`) |
| `EXPRESS_TURNSTILE_SITE_KEY` | Server | Turnstile site key; overridden by `/run/secrets/hana_portfolio_cf_key` in production |

## Installation & Development

1. Install dependencies for both the frontend and the BFF server:

```bash
npm install
npm --prefix server install
```

2. Ensure the required environment files exist for your target mode (for example `.env.sit` / `server/.env.sit`, or `.env.dev` / `server/.env` if running `dev` mode).

3. Run in development mode (starts BFF server + Vite dev server):

```bash
npm run dev
```

## Available Scripts

### Root (`package.json`)

| Script | Description |
| --- | --- |
| `npm run dev` | Builds and starts the Express BFF (`start:dev`) alongside Vite dev server (`--mode dev`) |
| `npm run build` | Installs & builds `server/` and builds the React frontend into `dist/` |
| `npm run build:dev` | Builds `server/` and frontend with `--mode dev` |
| `npm run build:production` | Builds `server/` and frontend with `--mode production` |
| `npm run checkTs` | Runs TypeScript check (`tsc --noEmit`) |
| `npm run preview` | Previews the built Vite app locally |
| `npm run lint` / `npm run lint:fix` | Runs ESLint on `src/` |
| `npm run prettier` / `npm run prettier:fix` | Checks or formats `src/` with Prettier |
| `npm run format` | Runs Prettier fix and ESLint fix |
| `npm run test` / `npm run test:ci` | Runs frontend Vitest suite |
| `npm run test:server` | Runs `server/` tests |
| `npm run test:ci:all` | Runs frontend and server tests |
| `npm run test:coverage` | Runs frontend tests with V8 coverage |

### Server (`server/package.json`)

| Script | Description |
| --- | --- |
| `npm --prefix server run build` | Compiles `server/src` to `server/dist` |
| `npm --prefix server start` | Starts compiled `dist/server.js` |
| `npm --prefix server run lint` | Runs ESLint on `server/` |
| `npm --prefix server run test:coverage` | Runs server Vitest suite with coverage |

## How to Run (Docker)

### 1. Prepare Docker Secrets (Swarm)

Create the external Docker secrets required by `docker-swarm.yaml`:

**Linux:**

```bash
echo "mySecretApi" | sudo docker secret create hana_portfolio_api_key -
echo "MySecurePassword" | sudo docker secret create hana_portfolio_db_password -
echo "MySecurePassword" | sudo docker secret create hana_portfolio_redis_password -
```

**Windows (PowerShell):**

```powershell
cmd /c "set /p =mySecretApi<nul" | docker secret create hana_portfolio_api_key -
cmd /c "set /p =MySecurePassword<nul" | docker secret create hana_portfolio_db_password -
cmd /c "set /p =MySecurePassword<nul" | docker secret create hana_portfolio_redis_password -
```

> Make sure to configure a [Cloudflare Turnstile](https://developers.cloudflare.com/turnstile/) widget and provide its site key (`VITE_TURNSTILE_SITE_KEY`).

### 2. Run with Docker Compose (SIT)

```bash
docker compose up -d --build
```

- Exposes port `3001` directly (`http://localhost:3001/dickyherlambang/`) and includes Traefik labels for `http://portfolio.sit`.

### 3. Deploy with Docker Swarm (SIT Stack)

```bash
docker swarm init
docker network create --driver=overlay --attachable hana-network
docker stack deploy -c docker-swarm.yaml hana_portfolio
```

- Access the Traefik-routed application at `http://portfolio.sit/dickyherlambang/`.

## Deployment

This project can be deployed using:

- **Docker / Docker Swarm** (multi-stage images in `Dockerfile/`)
- **Traefik** or **Nginx** reverse proxy in front of the Express BFF container
- **Node.js** hosting running `server/dist/server.js` alongside the built `dist/` bundle

## Contact

Feel free to connect with me:

- [LinkedIn](https://linkedin.com/in/dicky-herlambang-b8247813a)
- [GitHub](https://github.com/Nicklas373)
- [Email](mailto:herlambangdicky5@gmail.com)

---

# HANA-CI Build Project 2016 - 2026
