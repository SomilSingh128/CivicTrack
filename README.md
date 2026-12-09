# CivicTrack - SmartCity Issue Management System

A full-stack civic-tech platform where citizens can report local issues (potholes, garbage, streetlights, water supply, etc.), track them through to resolution, and municipal staff can manage, assign, and resolve complaints through a dedicated admin portal.

Built with **React + Vite + Tailwind CSS** on the frontend and **Node.js + Express + MongoDB** on the backend.

---

## 1. What's included

- **Citizen Portal** — register/login, visual category-based complaint reporting, photo upload, live GPS location + map pin, complaint tracking timeline, complaint history with filters, notifications, profile management, post-resolution feedback/rating.
- **Municipal Admin Portal** — dashboard with live stats, complaint management (search/filter/sort/assign/status/priority/notes/reject/resolve), map view of all complaints, department management, officer management, citizen management, analytics dashboard (Recharts), settings.
- **Demo data seeder** — creates a ready-to-use admin account, 5 demo citizens, 6 departments, 6 officers, and ~28 realistic complaints so the dashboards are populated immediately.

---

## 2. Requirements

Install these before you start:

1. **Node.js** (v18 or newer) — [https://nodejs.org](https://nodejs.org) (choose the LTS version)
2. **MongoDB** — either:
   - **MongoDB Community Server** installed locally ([https://www.mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)), or
   - A free **MongoDB Atlas** cluster ([https://www.mongodb.com/cloud/atlas/register](https://www.mongodb.com/cloud/atlas/register)) — easier if you don't want to install MongoDB locally.
3. **VS Code** — [https://code.visualstudio.com](https://code.visualstudio.com)
4. (Optional) A **Cloudinary** account for cloud image storage — [https://cloudinary.com](https://cloudinary.com). If you skip this, uploaded photos are automatically stored locally in `backend/uploads` instead — the app works fully either way.

---

## 3. Project structure

```
SmartCity-Complaint-System/
├── backend/                 # Node.js + Express + MongoDB API
│   ├── config/               # DB and Cloudinary configuration
│   ├── controllers/          # Route handler logic
│   ├── middleware/           # Auth, upload, error handling
│   ├── models/                # Mongoose schemas (User, Complaint, Department, Officer, Notification, Feedback)
│   ├── routes/                # Express route definitions
│   ├── seed/                  # Demo data seeder script
│   ├── uploads/               # Local image storage (used if Cloudinary is not configured)
│   ├── utils/                  # Helper functions (JWT, complaint ID generator)
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/                 # React + Vite + Tailwind CSS app
│   ├── src/
│   │   ├── api/                # Axios instance
│   │   ├── components/         # Shared, citizen, and admin UI components
│   │   ├── context/             # Auth & Toast React contexts
│   │   ├── pages/                # Route-level pages (auth, citizen, admin, common)
│   │   └── utils/                 # Shared constants and formatters
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .env.example              # Copy of backend/.env.example for quick reference
└── README.md                 # You are here
```

---

## 4. Setting up MongoDB

### Option A — Local MongoDB (Windows)

1. Install MongoDB Community Server using the Windows installer.
2. During installation, make sure "Install MongoDB as a Service" is checked — this means MongoDB will start automatically.
3. Once installed, MongoDB runs at: `mongodb://127.0.0.1:27017`
4. No extra setup needed — the backend's default `.env.example` already points to this address.

### Option B — MongoDB Atlas (cloud, no local install)

1. Create a free account and cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register).
2. Under **Database Access**, create a database user with a username and password.
3. Under **Network Access**, add your current IP (or `0.0.0.0/0` for development).
4. Click **Connect > Drivers**, copy the connection string (it looks like `mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/`).
5. Paste it into `MONGO_URI` in your `backend/.env` file (see step 6 below), adding a database name at the end, e.g.:
   `mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/smartcity_complaints`

---

## 5. (Optional) Setting up Cloudinary

If you want uploaded complaint photos stored in the cloud instead of on your local disk:

1. Sign up at [https://cloudinary.com](https://cloudinary.com) (free tier is enough).
2. From your Cloudinary Dashboard, copy your **Cloud Name**, **API Key**, and **API Secret**.
3. Paste them into `backend/.env` (see step 6).

**If you skip this step, do nothing** — the app automatically detects that Cloudinary isn't configured and stores uploaded images locally in `backend/uploads/`, served at `http://localhost:5000/uploads/...`. Everything still works.

---

## 6. Installing and running (Windows + VS Code)

### Step 1 — Extract and open the project

1. Extract `SmartCity-Complaint-System.zip` to a folder, e.g. `C:\Projects\SmartCity-Complaint-System`.
2. Open that folder in VS Code (`File > Open Folder...`).
3. Open a terminal in VS Code: `Terminal > New Terminal`.

### Step 2 — Install backend dependencies

```powershell
cd backend
npm install
```

### Step 3 — Configure backend environment variables

1. In the `backend` folder, copy `.env.example` to a new file named `.env`:
   ```powershell
   copy .env.example .env
   ```
2. Open `backend/.env` in VS Code and fill in:
   - `MONGO_URI` — leave as-is for local MongoDB, or paste your Atlas connection string.
   - `JWT_SECRET` — replace with any long random string (e.g. mash your keyboard).
   - `CLOUDINARY_*` — optional, leave blank to use local image storage.

### Step 4 — Seed demo data

Still inside the `backend` folder:

```powershell
npm run seed
```

This will connect to your database, clear any existing data in the relevant collections, and insert demo admin/citizen accounts, departments, officers, and sample complaints. You should see a confirmation message with demo login credentials printed in the terminal.

### Step 5 — Start the backend server

```powershell
npm run dev
```

You should see `Smart City backend running on port 5000` and `MongoDB connected: ...`. Leave this terminal running.

### Step 6 — Install frontend dependencies

Open a **second terminal** in VS Code (`Terminal > New Terminal` — don't close the backend one):

```powershell
cd frontend
npm install
```

### Step 7 — Configure frontend environment variables

```powershell
copy .env.example .env
```

The default `VITE_API_URL=http://localhost:5000/api` already matches the backend — no changes needed unless you changed the backend's `PORT`.

### Step 8 — Start the frontend

```powershell
npm run dev
```

Vite will print a local URL, typically `http://localhost:5173`. Open it in your browser.

---

## 7. Demo login credentials

**Admin (Municipal Admin Portal — `/admin/login`):**
- Email: `admin@smartcity.gov.in`
- Password: `admin123`

**Citizen (Citizen Portal — `/login`):**
- Email: `aarav@example.com`
- Password: `citizen123`

(Other seeded citizens: `priya@example.com`, `rohan@example.com`, `sneha@example.com`, `vikram@example.com` — all use password `citizen123`.)

You can also register a brand-new citizen account directly from the app at any time.

---

## 8. Common errors and solutions

| Problem | Likely cause | Fix |
|---|---|---|
| `MongoDB connection error` on backend start | MongoDB isn't running, or `MONGO_URI` is wrong | Make sure MongoDB service is running (Windows: check Services app for "MongoDB"), or double-check your Atlas connection string and that your IP is allowed under Network Access |
| Frontend shows network errors / requests fail | Backend isn't running, or wrong `VITE_API_URL` | Make sure the backend terminal shows "running on port 5000"; check `frontend/.env` matches the backend port |
| `EADDRINUSE` when starting backend | Port 5000 already used by another process | Change `PORT` in `backend/.env` to something else (e.g. 5050) and update `VITE_API_URL` in `frontend/.env` to match |
| Login fails with correct demo credentials | Seed script wasn't run, or ran against a different database | Re-run `npm run seed` inside `backend`, and confirm `MONGO_URI` is the same in the terminal where you seeded and where the server runs |
| Photo upload fails | File too large (>5MB) or wrong format | Only JPG, PNG, WEBP under 5MB are accepted |
| "Use My Current Location" doesn't work | Browser blocked location permission, or not using HTTPS/localhost | Allow location access when prompted; this feature requires `localhost` or HTTPS (both satisfied automatically in local dev) |
| Map doesn't render / looks broken | Leaflet CSS didn't load | Make sure you have an internet connection — the map tiles and Leaflet's default marker icons are loaded from OpenStreetMap/unpkg CDNs |
| `npm install` fails on Windows | Long file paths or permission issues | Try running the terminal as Administrator, or move the project to a shorter path like `C:\Projects\SmartCity` |

---

## 9. Notes on image storage

By default (no Cloudinary credentials), uploaded complaint photos are saved to `backend/uploads/` and served locally. This is intentional so the project runs immediately without any external accounts. If you configure Cloudinary credentials in `backend/.env`, new uploads will automatically switch to using Cloudinary instead — no code changes required.

---

## 10. Tech stack summary

**Frontend:** React 18, Vite, Tailwind CSS, React Router, Axios, Lucide React icons, Leaflet + React-Leaflet (OpenStreetMap), Recharts

**Backend:** Node.js, Express, MongoDB, Mongoose, JWT authentication, bcryptjs, Multer (+ optional Cloudinary)

---

## 11. Building for production

```powershell
cd frontend
npm run build
```

This outputs a static build to `frontend/dist`, which can be deployed to any static host (Vercel, Netlify, etc.) as long as it points `VITE_API_URL` at your deployed backend.

The backend can be deployed to any Node host (Render, Railway, etc.) — just set the same environment variables from `backend/.env.example` in your hosting provider's dashboard.

---

Good luck with your presentation! 🏙️
