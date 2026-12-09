# CivicTrack – Smart City Issue Management System

A full-stack civic-tech platform where citizens can report local issues (potholes, garbage, streetlights, water supply, etc.), track them through to resolution, and municipal staff can manage, assign, and resolve complaints through a dedicated admin portal.

Built with **React + Vite + Tailwind CSS** on the frontend and **Node.js + Express + MongoDB** on the backend.

---

## 1. What's included

- **Citizen Portal** — register/login, visual category-based complaint reporting, photo upload, live GPS location + map pin, complaint tracking timeline, complaint history with filters, notifications, profile management, post-resolution feedback/rating.
- **Municipal Admin Portal** — dashboard with live stats, complaint management (search/filter/sort/assign/status/priority/notes/reject/resolve), map view of all complaints, department management, officer management, citizen management, analytics dashboard (Recharts), settings.
- **Demo data seeder** — creates a ready-to-use admin account, 5 demo citizens, 6 departments, 6 officers, and approximately 28 realistic complaints.

---

## 2. Requirements

Install these before you start:

1. **Node.js** (v18 or newer) — [https://nodejs.org](https://nodejs.org) (choose the LTS version)
2. **MongoDB** — either:
   - **MongoDB Community Server** installed locally ([https://www.mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)), or
   - A free **MongoDB Atlas** cluster ([https://www.mongodb.com/cloud/atlas/register](https://www.mongodb.com/cloud/atlas/register)).
3. **VS Code** — [https://code.visualstudio.com](https://code.visualstudio.com)
4. (Optional) A **Cloudinary** account for cloud image storage — [https://cloudinary.com](https://cloudinary.com). If you skip this, uploaded photos are stored locally in `backend/uploads`.

---

## 3. Project structure

```text
CivicTrack/
├── backend/                 # Node.js + Express + MongoDB API
│   ├── config/              # DB and Cloudinary configuration
│   ├── controllers/         # Route handler logic
│   ├── middleware/          # Auth, upload, error handling
│   ├── models/              # Mongoose schemas
│   ├── routes/              # Express route definitions
│   ├── seed/                # Demo data seeder script
│   ├── uploads/             # Local image storage
│   ├── utils/               # Helper functions
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/                # React + Vite + Tailwind CSS app
│   ├── src/
│   │   ├── api/             # Axios instance
│   │   ├── components/      # Shared, citizen, and admin UI components
│   │   ├── context/         # Auth & Toast React contexts
│   │   ├── pages/           # Route-level pages
│   │   └── utils/           # Shared constants and formatters
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .env.example
└── README.md
```

---

## 4. Setting up MongoDB

### Option A — Local MongoDB (Windows)

1. Install MongoDB Community Server using the Windows installer.
2. During installation, make sure "Install MongoDB as a Service" is checked.
3. MongoDB runs at: `mongodb://127.0.0.1:27017`
4. The backend's default `.env.example` points to this address.

### Option B — MongoDB Atlas

1. Create a free account and cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register).
2. Under **Database Access**, create a database user.
3. Under **Network Access**, add your current IP.
4. Click **Connect > Drivers** and copy the connection string.
5. Paste it into `MONGO_URI` in your `backend/.env` file, adding the database name if required. The existing project database name is `smartcity_complaints`.

---

## 5. (Optional) Setting up Cloudinary

If you want uploaded complaint photos stored in the cloud:

1. Sign up at [https://cloudinary.com](https://cloudinary.com).
2. From your Cloudinary Dashboard, copy your **Cloud Name**, **API Key**, and **API Secret**.
3. Paste them into `backend/.env`.

If you skip this step, the app stores uploaded images locally in `backend/uploads/`.

---

## 6. Installing and running (Windows + VS Code)

### Step 1 — Extract and open the project

1. Extract the project into a folder, for example: `C:\Projects\CivicTrack`.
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

2. Open `backend/.env` and configure:

- `MONGO_URI` — your MongoDB connection string.
- `JWT_SECRET` — a long random secret.
- `CLOUDINARY_*` — optional, leave blank to use local image storage.

### Step 4 — Demo data seeder

**Warning:** The seed script clears existing data in relevant collections before inserting demo records. Do not