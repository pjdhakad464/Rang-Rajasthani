# Rang Rajasthani

Community-first social initiative website for **Rang Rajasthani** (*"The Colors of Rajasthan"*), separate from the Live Sach project and repository.

## Architecture
- **Frontend (`frontend/`)** — Static-first HTML/CSS/vanilla JS site built into `frontend/dist/` for **Vercel** (`vercel.json`) or **Netlify** (`netlify.toml`).
- **Backend (`backend/`)** — Lightweight Node.js API for **Render** (`render.yaml`) exposing `POST /api/submit` and `GET /api/health`.
- **Database (`database/`)** — PostgreSQL schema (`database/schema.sql`) compatible with both **Supabase** and **Neon**.
- **Cold-Start Prevention** — Point a 1-minute cron monitor (e.g., cron-job.org / UptimeRobot) at `GET https://<your-render-service>.onrender.com/api/health`.

## The Four Rang Pillars
1. **Gyaan Rang** (*The color of knowledge*) — Digital marketing & journalism training for rural youth and students
2. **Vyapaar Rang** (*The color of enterprise*) — Local business/MSME support & ODOP-style district product policy spotlights
3. **Niyam Rang** (*The color of governance*) — Plain-language civic, scheme & constitutional literacy
4. **Sanskar Rang** (*The color of culture & values*) — Rajasthani heritage, community trust & sustainable CSR/sponsorship partnerships

## Local Development

```powershell
# Build static frontend + sitemap.xml + robots.txt
npm run build

# Run unified local preview + API on http://localhost:4321
npm start
```

Locally (without `DATABASE_URL`), form submissions save automatically to `backend/submissions/*.csv` and `submissions.jsonl`.

## Production Deployment Steps
1. **Database (Supabase or Neon):** Create a Postgres project and run `database/schema.sql` in the SQL Editor.
2. **Backend (Render):** Connect `pjdhakad464/Rang-Rajasthani` using `render.yaml` (Root Directory: `backend`). Set `DATABASE_URL` (from Supabase/Neon) and `ALLOWED_ORIGIN` (your Vercel/Netlify URL).
3. **Cold Start Prevention:** Create a 1-minute HTTP `GET` cron check against `https://<your-render-service>.onrender.com/api/health`.
4. **Frontend (Vercel or Netlify):** Update `forms.endpoint` in `frontend/src/data/site.json` to `https://<your-render-service>.onrender.com/api/submit`, then deploy `frontend/dist` using `vercel.json` or `netlify.toml`.
