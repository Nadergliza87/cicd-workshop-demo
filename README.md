# Workshop App

A tiny Node.js service (no dependencies) used in the "From Code to Deployment" hands-on workshop.
The workshop runs as a mini Sprint: pick a story from [BACKLOG.md](BACKLOG.md), build it, and ship it through the pipeline.

| Endpoint | Returns |
|---|---|
| `GET /health` | `{ "status": "ok" }` |
| `GET /` | message, `version`, `environment` |

## Run locally

```bash
npm test
npm start            # http://localhost:3000
```

## Run with Docker

```bash
docker build --build-arg APP_VERSION=local -t workshop-app .
docker run --rm -p 3000:3000 workshop-app
```

## Pipelines

| Workflow | Trigger | What it does |
|---|---|---|
| `ci.yml` | Pull Request | tests + Docker build check |
| `deploy-qa.yml` | merge to `main` | CI, push image to GHCR, deploy to **qa** |
| `deploy-prod.yml` | manual | deploy a chosen image tag to **production** after approval |

## One-time repo setup (before the workshop)

1. Create ONE repo for the live demo (the presenters drive it on the projector). Use a second GitHub account (or a colleague) as the Required reviewer so approval is real; the volunteer Product Owner then clicks Approve on the presenter's screen with that account.
2. Settings > Environments: create `qa` and `production`.
3. In `production`: add **Required reviewers** (the second account) and turn on **Prevent self-review**. Add a secret `DEPLOY_API_KEY` (any dummy value).
4. Settings > Actions > General > Workflow permissions: allow read and write (needed to push to GHCR).
5. Optional: Settings > Branches: protect `main`, require the `build-and-test` check.

## Note on "deploy"

`scripts/deploy.sh` runs the container on the CI runner and smoke-tests it, so the whole pipeline
works with no server. To deploy for real, replace the marked section in that script.
