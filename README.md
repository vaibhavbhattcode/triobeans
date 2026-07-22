# ☕ TRIO BEANS — Production-Ready Luxury Cafe & Workspace Web Application

> **Tagline:** Brew • Work • Connect  
> **Location:** VIP Road, Vesu, Surat, Gujarat 395007  
> **Brand Personality:** Luxury, Minimal, Modern, Warm, Friendly, Elegant, Instagram Worthy, Coffee Culture, Workspace Friendly, Gujarati Dayro Events.

---

## 🌟 Overview

**Trio Beans** is a production-ready, ultra-luxurious web application built for Surat’s premier coffee sanctuary and hybrid workspace. Designed to outperform 99% of cafe websites with aesthetics drawing inspiration from Apple, Starbucks Reserve, Blue Bottle Coffee, Aesop, Framer, and Linear.

---

## 🛠️ Tech Stack

### Frontend (`/client`)
- **Core:** React 19 + Vite + TypeScript
- **Styling:** Tailwind CSS with custom Luxury Coffee Palette (Espresso, Warm Cream, Roasted Mocha, Liquid Gold)
- **3D & Canvas:** Interactive HTML5 Canvas 3D Ceramic Coffee Cup with particle steam & ambient mouse tracking
- **Animations & FX:** Framer Motion scroll reveals, glassmorphism overlays, noise textures, cursor spotlight glow
- **Icons:** Lucide React

### Backend (`/server`)
- **Runtime:** Node.js + Express.js (ES Modules)
- **Database:** MongoDB with Mongoose Schema validation
- **Authentication:** JWT (JSON Web Tokens) with bcrypt password hashing
- **Security:** Helmet, CORS, express-rate-limit
- **Order & Reservation Management:** Live booking APIs, CSV export for orders

---

## 📁 Directory Structure

```
Trio Beans/
├── client/                   # Frontend React 19 + Vite application
│   ├── src/
│   │   ├── components/       # Layouts, 3D Coffee Cup, Cart Drawer, Modal, Effects
│   │   ├── context/          # Auth & Cart Contexts
│   │   ├── pages/            # 16+ Customer & Admin Pages
│   │   │   └── admin/        # CMS Dashboard, Orders, Menu, Events, Settings
│   │   ├── services/         # API Service Client
│   │   └── types/            # TypeScript Domain Definitions
│   └── vite.config.ts
├── server/                   # Backend Node.js / Express API
│   ├── src/
│   │   ├── config/           # Database Connection
│   │   ├── controllers/      # REST API Controllers & Mock Fallbacks
│   │   ├── middleware/       # JWT Auth & Security
│   │   ├── models/           # Mongoose Models
│   │   ├── routes/           # Router Endpoints
│   │   ├── utils/            # Luxury Seed Dataset
│   │   └── server.js         # API Server Entrypoint
│   └── .env
└── package.json              # Root script runner
```

---

## 🚀 Quick Start Guide

### 1. Install Dependencies
Run from the root directory:
```bash
npm run install:all
```

### 2. Launch Backend API Server
```bash
npm run server
```
*Runs on `http://localhost:5000` with automatic memory/MongoDB data fallback.*

### 3. Launch Frontend Client
```bash
npm run client
```
*Runs on `http://localhost:5173`.*

---

## 🔐 Admin Portal Credentials

- **URL:** `/admin`
- **Email:** `admin@triobeans.com`
- **Password:** `admin123`

---

## 🌐 Deployment Instructions

### Deploying Frontend to Vercel
1. Set Framework Preset to **Vite**.
2. Root Directory: `client`.
3. Build Command: `npm run build`.
4. Output Directory: `dist`.

### Deploying Backend to DigitalOcean / Railway / Render
1. Environment Variables: Set `MONGODB_URI`, `JWT_SECRET`, `PORT=5000`.
2. Start Command: `npm start` in `server` directory.

---

## 📜 License
Privately developed for **Trio Beans Surat, Gujarat**.
