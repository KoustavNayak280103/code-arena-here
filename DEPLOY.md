# Code Arena Deployment

This project should be hosted as one Docker web service. The backend serves the built Vite frontend in production, and Docker installs the language runtimes needed by the code executor.

## Recommended: Render, Railway, Fly.io, or a VPS

Use the repository root as the service root:

```text
coding-platform/
```

The root now contains:

- `Dockerfile` - builds frontend, installs backend, installs Python/g++/Java.
- `.dockerignore` - keeps deploy builds smaller.
- `render.yaml` - optional Render blueprint.

## Environment

Set this environment variable on the host:

```text
NODE_ENV=production
```

The app listens on:

```text
PORT
```

If the platform does not set `PORT`, it falls back to `3001`.

## Render

1. Push `coding-platform` to GitHub.
2. In Render, create a new Web Service from the repo.
3. Choose Docker as the environment.
4. Set the root directory to the folder containing this `Dockerfile`.
5. Set health check path to `/api/health`.
6. Deploy.

If using Render Blueprints, use the included `render.yaml`.

## Railway

1. Push `coding-platform` to GitHub.
2. Create a new Railway project from the repo.
3. Railway should detect the root `Dockerfile`.
4. Add `NODE_ENV=production`.
5. Deploy.

## Local Docker Test

From the `coding-platform` folder:

```bash
docker build -t code-arena .
docker run --rm -p 3001:3001 code-arena
```

Open:

```text
http://localhost:3001
```

Check API health:

```text
http://localhost:3001/api/health
```

## Security Note

This app runs submitted code on the server. For public traffic, add stronger sandboxing before sharing it widely: per-request containers, rate limiting, memory limits, and a non-root runtime user.
