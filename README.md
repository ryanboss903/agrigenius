# 🌿 AgriGenius — Smart Agriculture & AI Crop Intelligence for Kenya

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20+-green?logo=node.js)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue?logo=typescript)](https://www.typescriptlang.org/)
[![ONNX Runtime](https://img.shields.io/badge/ONNX_Runtime-1.30-blueviolet)](https://onnxruntime.ai/)
[![PostgreSQL](https://img.shields.io/badge/Neon_Postgres-PostGIS-336791?logo=postgresql)](https://neon.tech/)

**AgriGenius** is Kenya's premier AI-powered precision agriculture platform, providing smallholder farmers, agronomists, and produce buyers with:

1. **AI Crop Disease Diagnosis** — Powered by our company-trained **MobileNetV3 ONNX model** (16.9MB, 90.2% test set accuracy across 22 classes spanning beans, corn, peppers, potatoes, and tomatoes).
2. **Hyperlocal Weather Intelligence** — Free, accurate agro-meteorological forecasting (rain risk, spray window guidance, humidity, wind) tailored to Kenya's 47 counties.
3. **Kenya Produce Exchange (Marketplace)** — Real listings and buyer demand with geospatial filtering, direct M-Pesa contact rails, and farmer verification.
4. **Live Market Prices** — Real market benchmark tracking across major trading centers (Wakulima/Nairobi, Kongowea/Mombasa, Eldoret, Nakuru, Kisumu).

---

## 🏗️ Architecture

```
agrigenius/
├── app/                  # Next.js 14 App Router (Frontend)
│   ├── home/             # Dynamic dashboard with weather, market ticker & actions
│   ├── scan/             # Crop photo capture & AI diagnosis flow
│   ├── marketplace/      # Kenya Produce Exchange & listing management
│   ├── farm/             # Soil & agronomic monitoring
│   ├── assistant/        # Daktari wa Shamba AI agronomy chat
│   └── (auth)/           # Login, signup & 4-step farmer onboarding
├── components/           # Reusable UI & navigation components
├── lib/                  # AuthContext, API client, location utils
├── server/               # Express.js + PostGIS + ONNX Backend
│   ├── ml/models/        # MobileNetV3 ONNX model + dynamic labels.json
│   ├── src/
│   │   ├── routes/       # Auth, Scans, Weather, Market Prices, Listings
│   │   ├── services/     # cropClassifier.ts (ONNX inference pipeline)
│   │   └── db/           # Neon PostgreSQL connection pool & migrations
│   └── package.json
└── package.json
```

---

## 🚀 Environment Variables

### 1. Frontend (`.env.local` / Vercel Environment Variables)

| Variable | Description | Example |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | Full URL to the backend API | `https://api.yourdomain.com/api` (or empty for local rewrites) |
| `BACKEND_INTERNAL_URL` | Used by Next.js server-side rewrites | `https://api.yourdomain.com` |

### 2. Backend (`server/.env` / Render / Railway / Docker)

| Variable | Description | Example |
|---|---|---|
| `DATABASE_URL` | Neon PostgreSQL connection string with SSL | `postgresql://user:pass@ep-xyz.aws.neon.tech/neondb?sslmode=require` |
| `JWT_SECRET` | 32+ character secret for JWT tokens | `your-secure-jwt-secret-key-min-32-chars` |
| `PORT` | HTTP port for Express server | `5000` |
| `NODE_ENV` | Environment mode | `production` or `development` |

---

## ⚡ Deployment to Vercel

### Step 1: Push Repository to GitHub
The project is set up as a standard repository. Push the root to GitHub.

### Step 2: Import into Vercel
1. Log in to your [Vercel Dashboard](https://vercel.com).
2. Click **Add New** → **Project** and select your GitHub repository `agrigenius`.
3. **Framework Preset**: Next.js (automatically detected).
4. **Root Directory**: `./` (leave default).

### Step 3: Configure Environment Variables in Vercel
Under **Project Settings → Environment Variables**:
- If your backend is deployed (on Render, Railway, or VPS), set:
  - `NEXT_PUBLIC_API_URL` = `https://your-backend-domain.com/api`
  - `BACKEND_INTERNAL_URL` = `https://your-backend-domain.com`
- Click **Deploy**.

---

## 🛠️ Deploying the Backend (`/server`)

The backend requires Node.js runtime with native binary support for `sharp` and `onnxruntime-node`. It can be deployed in 1-click on:

### Option A: Railway / Render (Recommended)
1. Point Railway/Render to the GitHub repository.
2. Set Root Directory to `server`.
3. **Build Command**: `npm install && npm run build`
4. **Start Command**: `npm run start`
5. Add environment variables:
   - `DATABASE_URL`
   - `JWT_SECRET`
   - `PORT` = `5000`
   - `NODE_ENV` = `production`

---

## 💻 Local Development

### 1. Start Express Backend:
```bash
cd server
npm install
npm run dev
# Running on http://localhost:5000
```

### 2. Start Next.js Frontend:
```bash
npm install
npm run dev
# Running on http://localhost:3002
```

---

## 📄 License
Proprietary & Confidential — AgriGenius Kenya 2026.
