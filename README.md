# Portfolio Admin Dashboard

Admin app for the portfolio: profile, projects, experience, testimonials, skills, messages, settings and analytics.
React 19 + TypeScript, Vite, Tailwind CSS v4, React Router (data router), Redux Toolkit Query, react-hook-form + zod.

## Setup

```bash
npm i
cp .env.example .env   # then edit if your API or site run elsewhere
npm run dev            # http://localhost:5174
```

| Variable | Purpose |
|---|---|
| `VITE_API_BASE_URL` | Express API base, e.g. `http://localhost:5000/api/v1` |
| `VITE_SITE_URL` | Public portfolio, used for "View site" and project preview links |

The dashboard needs the API from `D:\pp-server` running (contract: `D:\pp-server\API.md`).
Sign in with the admin created by `npm run seed` in that project. The API must allow this origin in CORS.

## Scripts

- `npm run dev` – dev server on port 5174
- `npm run build` – typecheck and production build into `dist/`
- `npm run lint` – ESLint
- `npm run preview` – serve the build locally

## Deploy

Any static host works. Build with `npm run build`, publish `dist/`, and set the two `VITE_*` variables in the host's
build settings (they are baked in at build time).

It is a single-page app, so every path must fall back to `index.html`:

- **Vercel** – `vercel.json` already contains the rewrite.
- **Netlify** – `public/_redirects` is copied into `dist/` and handles it.
