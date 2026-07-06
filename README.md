# Dementia Benchmark — Supervisor Report Site

Static Next.js site deployed to Vercel. Auto-redeploys on every push to `main`.

## Update content

Edit any file under `content/`, then:

```bash
git add content/
git commit -m "content: update section X"
git push
```

Vercel rebuilds in ~30–60s.

## Update stats

Edit `data/stats.json` and push.

## Run locally

```bash
npm install
npm run dev          # dev server at localhost:3000
npm run build        # production build
npm test             # unit tests
```

## Deploy to Vercel (first time)

1. Push this repo to GitHub.
2. Go to vercel.com → New Project → Import your GitHub repo.
3. Keep all defaults (Next.js auto-detected). Click Deploy.
4. Copy the `*.vercel.app` URL and share with your supervisor.
