````markdown
# 🎄 Laravel Go — Christmas GitHub Developer Card

A full-stack **Laravel for Go** starter showcase built on Go's standard `net/http`, **Inertia.js + React + TypeScript**, **Tailwind CSS**, and **SQLite**.

Enter any GitHub username (or visit `/?user=username`) to generate a shareable Christmas Developer Card featuring a custom SVG Festive Go Gopher, falling snow, a starry winter night sky, and live GitHub profile stats cached in Go.

---

## ✨ What This Project Demonstrates

- **Laravel Go Full-Stack Flow:** Routing (`routes/web.go`), `*web.Request` / `*web.Response` handlers (`handlers/welcome/`), and `inertia.Render` passing typed Go structs straight to React.
- **Dual Database Support (SQLite + PostgreSQL):** Configured in `bootstrap/app.go` so you can run zero-setup SQLite locally and switch to PostgreSQL in production simply by changing `DATABASE_URL`.
- **External API Fetching & Caching:** Fetches public GitHub profiles with a 5-second timeout and 1-hour in-memory cache to respect rate limits.
- **Single-Binary Docker Deployment:** Multi-stage `Dockerfile` ready for Render, Fly.io, Railway, or any VPS.

---

## 🚀 Local Setup

### Prerequisites

- **Go 1.27+**
- **Node.js (LTS)**
- **Laravel CLI:**
  ```bash
  curl -fsSL [https://laravel.com/install.sh](https://laravel.com/install.sh) | sh
  ```
````

### Run Locally

1. **Clone the repository and install dependencies:**

```bash
git clone <your-repo-url>
cd sample-larago
go mod tidy
npm install

```

2. **Configure `.env` for SQLite:**
   Copy `.env.example` to `.env` (if needed) and set:

```env
DATABASE_URL=sqlite:storage/database.sqlite
# Optional: raises GitHub API limit from 60/hr to 5,000/hr
GITHUB_TOKEN=

```

3. **Run database migrations:**

```bash
laravel migrate

```

This creates the default `users`, `sessions`, `cache`, and `jobs` tables inside `storage/database.sqlite`. 4. **Start the development server:**

```bash
laravel dev

```

Open **http://127.0.0.1:8000** in your browser. Changes to `.go`, `.env`, or React files automatically rebuild and hot-reload.

---

## 🗄️ Dual Database Driver Setup

Fresh Laravel Go apps default to PostgreSQL. To support SQLite locally while keeping PostgreSQL ready for production, both drivers are registered in `bootstrap/app.go`:

```go
Drivers: []db.Driver{postgres.Driver, sqlite.Driver},

```

Laravel Go automatically selects the right driver based on the scheme in `DATABASE_URL`.

---

## 🐳 Deployment (Docker / Render)

This repo includes a multi-stage `Dockerfile` that builds the Vite frontend and compiles the Go app into a single lightweight binary.

Set these environment variables on your host (e.g., Render):

- `APP_ENV=production`
- `APP_DEBUG=false`
- `APP_KEY=<your-base64-key>`
- `APP_URL=https://your-app.onrender.com`
- `DATABASE_URL=sqlite:storage/database.sqlite`
- `PORT=8000`
- `GITHUB_TOKEN=<optional-personal-access-token>`

Set the health check path to **`/up`**.

---

## 💭 First Impressions of Laravel Go

Historically, the Go community has endorsed a minimalist, standard-library-first culture. Laravel, on the other hand, has built a massive following around a "batteries-included" developer experience. While many Go purists will understandably prefer keeping things minimal, Laravel Go feels like a genuinely welcoming bridge for full-stack developers—especially those coming from frameworks like Django or Laravel PHP—who want Go’s performance without wiring everything up from scratch.

```

```
