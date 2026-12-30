# MERN Postgres Frontend — Task Manager

React + Vite frontend for the Task Manager sample application.
Part of a 3-repository system:

| Repo | Purpose |
|---|---|
| `mern-postgres-frontend` | This React app |
| `mern-postgres-backend` | Express + PostgreSQL API |
| `mern-postgres-playwright-tests` | Playwright Python UI/API/BDD tests |

## Run locally

```bash
npm install
cp .env.example .env   # VITE_API_URL=http://localhost:5000
npm run dev            # http://localhost:5173
```

Demo login (register first via the API, see backend README):
`demo@example.com` / `Demo@123`

## Environments

The API URL is injected at build time, so the same code is built
separately for each environment:

| Environment | VITE_API_URL source |
|---|---|
| Local | `.env` file |
| SQA | GitHub Actions variable `SQA_API_URL` |
| UAT | GitHub Actions variable `UAT_API_URL` |

## CI/CD

`.github/workflows/ci-cd.yml`: build on every push/PR -> deploy to SQA
(main only) -> trigger smoke tests in the Playwright repo -> deploy to
UAT (environment approval) -> trigger regression tests. See
`docs/ARCHITECTURE.md` in the Playwright tests repo for the full flow.
