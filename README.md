# DesignForge AI — Reference Implementation

Working prototype for the AI-powered application builder described in the PRD (v1.0, April 2026).
Turns Figma designs into functional B2B product UIs via an AI generation pipeline.

This repository contains:

- `backend/` — Node.js + Express API with JWT auth, mock AI generation pipeline, and in-memory store.
- `frontend/` — React 18 SPA with React Router, context-based state, and a dark editorial design system.

---

## Quick start

### 1. Backend

```bash
cd backend
cp .env.example .env
npm install
npm start
# → API running on http://localhost:4000
```

### 2. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm start
# → App running on http://localhost:3000
```

### 3. Log in

Use the seeded demo account:

- Email: `demo@designforge.ai`
- Password: `password123`

Or sign up for a new account.

---

## API reference

| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/auth/signup` | — | Register a new user |
| POST | `/auth/login` | — | Log in, returns JWT |
| GET | `/auth/me` | ✓ | Current user |
| GET | `/project` | ✓ | List user projects |
| POST | `/project/create` | ✓ | Create a project (draft) |
| POST | `/project/generate` | ✓ | Kick off AI generation (async) |
| GET | `/project/:id` | ✓ | Project + job progress |
| DELETE | `/project/:id` | ✓ | Soft delete |
| GET | `/download/:id` | ✓ (gated) | Download generated project |

Auth uses `Authorization: Bearer <JWT>` headers. Tokens expire in 7 days.

---

## Project structure

```
designforge/
├── backend/
│   ├── src/
│   │   ├── index.js                  ← Express entry
│   │   ├── routes/                   ← auth, projects, download
│   │   ├── controllers/              ← business logic per route
│   │   ├── middleware/               ← JWT auth, error handler
│   │   ├── services/
│   │   │   └── generationService.js  ← mock AI generation pipeline
│   │   └── utils/store.js            ← in-memory DB
│   └── package.json
│
└── frontend/
    ├── public/index.html
    └── src/
        ├── App.jsx                   ← router + guards
        ├── index.jsx
        ├── context/                  ← AuthContext, ToastContext
        ├── pages/                    ← Landing, Auth, Dashboard, Wizard, Generating, Result
        ├── components/
        │   ├── ui/                   ← Modal
        │   └── layout/               ← Navbar
        ├── utils/api.js              ← API client
        └── styles/globals.css        ← design system
```

---

## What's mocked

This is a reference implementation for the PRD. The following are mocked and would be replaced in a production build:

- **Database** — in-memory `Map` → Postgres + Supabase
- **File storage** — Figma files aren't actually parsed → S3 + Figma REST API
- **AI generation** — `generationService.js` simulates progress with `setTimeout` → Claude API with a structured component graph
- **Download** — returns a JSON manifest → real ZIP archive streamed from S3
- **Figma OAuth** — button shows an alert → full OAuth redirect flow

---

## Tech stack

**Backend:** Node.js, Express, JWT (`jsonwebtoken`), bcrypt, Helmet, CORS, express-rate-limit
**Frontend:** React 18, React Router 6, Context API, CSS variables (no framework)
**Design system:** Geist (display/body) + Instrument Serif (accent); dark editorial palette with warm ochre accent

---

## Author

Per the PRD: Ani Gevorgyan. Reference implementation by DesignForge AI engineering.
