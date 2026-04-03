# StudyHub — Academic Planner

A productivity dashboard for students. Track study sessions, manage tasks, monitor subject targets, earn achievement badges, and use the built-in Pomodoro timer.

## Features
- Pomodoro timer with session auto-logging
- Study sessions per subject with duration and notes
- Task manager with priority, due dates, and subject tagging
- Per-subject target hours with progress bars
- Activity heatmap (GitHub-style contribution graph)
- Achievement badges (first session, streaks, milestones)
- Dashboard summary stats
- JWT authentication

## Tech Stack
- **Frontend**: React 18 + TypeScript + Vite + Framer Motion
- **Backend**: Django 5 + DRF · **Database**: PostgreSQL · **Deploy**: Docker

## Quick Start
```bash
cp backend/.env.example backend/.env
docker compose up --build
# Frontend: http://localhost:5174   API: http://localhost:8000/api/
```

## Deploying (Railway + Netlify)
Backend → Railway → set env vars. Netlify → set `VITE_API_URL` + build from `frontend/`.

## API Reference

### Auth
`POST /api/auth/register/` · `POST /api/auth/login/` · `GET/PATCH /api/auth/profile/`

### StudyHub
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET/POST | `/api/subjects/` | Manage subjects |
| GET/PUT/DELETE | `/api/subjects/<id>/` | Subject detail |
| GET/POST | `/api/sessions/` | Study sessions |
| GET/POST | `/api/tasks/` | Tasks |
| GET/PUT/DELETE | `/api/tasks/<id>/` | Task detail |
| GET | `/api/achievements/` | My earned achievements |
| GET | `/api/stats/` | Dashboard summary stats |

## Environment Variables
`SECRET_KEY` · `DEBUG` · `DB_*` · `REDIS_URL` · `ALLOWED_HOSTS` · `CORS_ALLOWED_ORIGINS`
