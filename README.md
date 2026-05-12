# MedBill AI

End-to-end medical billing review app for denial triage, claim scrub checks, appeal drafting, case disposition, and audit tracking.

## Run locally

```powershell
npm start
```

Open `http://localhost:3000`.

## Optional AI review

Create `.env` from `.env.example` and set:

```text
INITIAL_ADMIN_EMAIL=admin@medbill.local
INITIAL_ADMIN_PASSWORD=use-a-long-temporary-password
OPENAI_API_KEY=your_api_key
OPENAI_MODEL=gpt-5.4-mini
```

Then restart the app. `INITIAL_ADMIN_PASSWORD` is required when bootstrapping users in production. Without an API key, the app uses the local rules/framework and still works.

## API

- `GET /api/health`
- `GET /api/cases`
- `POST /api/cases`
- `GET /api/cases/:id`
- `PUT /api/cases/:id`
- `DELETE /api/cases/:id`
- `POST /api/ai-review`

## Production preflight

```powershell
npm run deploy:check
```

For production, set:

```text
NODE_ENV=production
DATA_DIR=/var/data
INITIAL_ADMIN_PASSWORD=long-temporary-password
SESSION_HOURS=12
```

`DATA_DIR` must point to persistent storage. The Docker and Render configs both persist this directory.

## Deploy

### Render

1. Push this folder to GitHub.
2. Create a Render web service from the repo.
3. Use the included `render.yaml` blueprint, or create a web service manually.
4. Set `INITIAL_ADMIN_PASSWORD` as a secret environment variable.
5. Confirm the persistent disk is mounted at `/var/data`.
6. Open `/api/health` after deploy.

The included `render.yaml` can be used for Render blueprint deployment.

### Docker

```powershell
docker build -t medbill-ai .
docker run -p 3000:3000 --env-file .env medbill-ai
```

Or:

```powershell
docker compose up --build
```

## Corporate RCM workflows

The frontend includes denial, claim scrub, appeal, coding audit, prior authorization, eligibility, payment posting, underpayment, patient AR, and credentialing workflows. Each workflow produces findings, evidence requirements, KPI impact, handoff risk, SLA guidance, and a compliance guardrail.
