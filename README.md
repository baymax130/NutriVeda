# Nutriveda

Modern full-stack Ayurvedic wellness platform.

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React, Vite, Tailwind CSS, Framer Motion, React Router, Axios, Recharts |
| Backend | Node.js, Express.js |
| Database | MySQL |
| Auth | JWT, bcrypt |

## Project Structure

```
Nutriveda/
├── frontend/          # React SPA
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── layouts/
│       ├── routes/
│       ├── services/
│       ├── context/
│       ├── hooks/
│       ├── assets/
│       ├── animations/
│       ├── utils/
│       └── data/
├── backend/           # Express API
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── models/
│   ├── services/
│   ├── utils/
│   └── database/
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+
- MySQL 8+

### Database Setup

```bash
mysql -u root -p < backend/database/schema.sql
```

### Backend

```bash
cd backend
cp .env.example .env
# Edit .env with your MySQL credentials and JWT secret
npm install
npm run dev
```

API runs at `http://localhost:5000`

### Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

App runs at `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/users/me` | Get profile (JWT required) |
| PATCH | `/api/users/me/onboarding` | Complete profile onboarding (JWT required) |

## Auth flow

1. **Sign up** or **Log in** → JWT stored (localStorage if “Remember me”, else sessionStorage)
2. **Profile setup** (`/profile-setup`) — 4-step wellness onboarding
3. **Dosha quiz** (`/dosha-quiz`) — after profile setup → redirects to meal plan
4. **Meal plan** (`/meal-plan`) — generate Ayurvedic recommendations → dashboard
5. **Dashboard** — dosha, meal plan summary, wellness insights

### Profile API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/profiles/me` | Get wellness profile (JWT) |
| POST | `/api/profiles/setup` | Complete onboarding + set `profile_completed` |
| PUT | `/api/profiles/me` | Update profile from dashboard |

### Dosha Quiz API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dosha/questions` | 15 weighted quiz questions |
| GET | `/api/dosha/result` | Latest analysis result (full row) |
| GET | `/api/dosha/latest` | Dashboard payload (scores + distribution) |
| POST | `/api/dosha/submit` | Submit answers `{ answers: number[] }` |
| DELETE | `/api/dosha/result` | Delete result before retake |

If upgrading an existing database, run:

```bash
mysql -u root -p nutriveda < backend/database/migrations/002_profiles_table.sql
mysql -u root -p nutriveda < backend/database/migrations/003_dosha_results.sql
mysql -u root -p nutriveda < backend/database/migrations/004_dosha_quiz_completed.sql
mysql -u root -p nutriveda < backend/database/migrations/005_meal_plans.sql
mysql -u root -p nutriveda < backend/database/migrations/006_meals_and_food_database.sql
mysql -u root -p nutriveda < backend/database/seeds/007_meals_foods_seed.sql
```

### Architecture

| Table | Role |
|-------|------|
| `meals` | Master reusable Ayurvedic meal library |
| `food_database` | Ingredient intelligence (search, dosha analysis) |
| `meal_plans` | Per-user generated personalized results |

The recommendation engine queries `meals` + `food_database`, scores by dosha/profile, then saves to `meal_plans`.

### Meal Plan API

Requires JWT + completed dosha quiz.

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/meal-plan/latest` | Latest saved personalized plan |
| POST | `/api/meal-plan/generate` | Generate & save plan from dosha + profile |
| GET | `/api/meals/recommended` | Scored meals from library (`?meal_type=breakfast`) |
| GET | `/api/foods/search` | Search food database (`?q=ginger`) |
| GET | `/api/foods` | List popular foods |

### Meal Logging & Wellness Points

Requires JWT + completed dosha quiz.

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/meals/log` | Log meal + Ayurvedic analysis + points |
| GET | `/api/meals/history` | Meal log history (`?limit=&offset=`) |
| GET | `/api/wellness/stats` | Points, streak, badges, charts, recent logs |

Run migration:

```bash
mysql -u root -p nutriveda < backend/database/migrations/008_meal_logs_wellness_points.sql
mysql -u root -p nutriveda < backend/database/migrations/009_wellness_field_structure.sql
```

## Features

- Dark modern Ayurvedic theme
- Protected dashboard routes with JWT
- Sidebar navigation layout
- Reusable UI components
- Dosha quiz, personalized meal plan engine, food search, chatbot (starter UI)
- Scalable folder architecture for both frontend and backend
