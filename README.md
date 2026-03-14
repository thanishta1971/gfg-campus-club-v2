# GfG Campus Club Website 🎓

A modern, production-ready React.js website for a GeeksforGeeks campus coding club.

---

## 📁 Folder Structure

```
gfg-campus-club/
├── public/
│   └── index.html              # HTML shell with Google Fonts
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Fixed responsive navbar
│   │   ├── Navbar.css
│   │   ├── Footer.jsx           # Multi-column footer
│   │   ├── Footer.css
│   │   ├── EventCard.jsx        # Reusable event card with hover animations
│   │   ├── EventCard.css
│   │   ├── CountdownTimer.jsx   # Live hackathon countdown timer
│   │   └── CountdownTimer.css
│   ├── pages/
│   │   ├── Home.jsx             # Hero + stats + countdown + events preview
│   │   ├── Home.css
│   │   ├── About.jsx            # Mission + timeline + skills grid
│   │   ├── About.css
│   │   ├── Events.jsx           # Filterable events grid
│   │   ├── Events.css
│   │   ├── Team.jsx             # Member profile cards
│   │   ├── Team.css
│   │   ├── Contact.jsx          # Contact form + join club section
│   │   └── Contact.css
│   ├── styles/
│   │   └── global.css           # CSS variables, resets, utility classes
│   ├── App.js                   # React Router setup
│   └── index.js                 # Entry point
├── vercel.json                  # SPA routing config for Vercel
├── package.json
└── README.md
```

---

## 🚀 Run Locally

### Step 1 — Install Node.js
Download and install Node.js (v18+) from https://nodejs.org

### Step 2 — Install dependencies
```bash
cd gfg-campus-club
npm install
```

### Step 3 — Start dev server
```bash
npm start
```

Open http://localhost:3000 in your browser.

### Step 4 — Build for production
```bash
npm run build
```
This creates an optimized `build/` folder ready for deployment.

---

## 🌐 Deploy to GitHub + Vercel

### Step 1 — Create GitHub Repository
1. Go to https://github.com → click **New repository**
2. Name it `gfg-campus-club` → click **Create repository**

### Step 2 — Push your code to GitHub
```bash
cd gfg-campus-club
git init
git add .
git commit -m "Initial commit — GfG Club website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/gfg-campus-club.git
git push -u origin main
```

### Step 3 — Deploy on Vercel
1. Go to https://vercel.com → sign in with GitHub
2. Click **Add New Project**
3. Import your `gfg-campus-club` repository
4. Keep all settings as default (Vercel auto-detects Create React App)
5. Click **Deploy**

Your site goes live at: `https://gfg-campus-club.vercel.app`

### Step 4 — Automatic deploys (optional but great)
Every `git push` to `main` will automatically trigger a new deployment on Vercel. No extra setup needed.

---

## ✏️ Customization Guide

| What to change | Where |
|---|---|
| Club name, college | `Navbar.jsx`, `Footer.jsx` |
| Hackathon countdown date | `Home.jsx` → `hackathonDate` variable |
| Events list | `Events.jsx` → `allEvents` array |
| Team members | `Team.jsx` → `teamMembers` array |
| Colors & fonts | `src/styles/global.css` → CSS variables |
| Contact email | `Contact.jsx`, `Footer.jsx` |

---

## 🛠 Tech Stack

- **React 18** — UI library
- **React Router v6** — Client-side routing
- **Pure CSS** with CSS Variables — No Tailwind dependency needed
- **Google Fonts** — Syne (display) + Space Mono (code feel)
- **Vercel** — Hosting & CI/CD

---

## 📸 Pages Overview

| Page | Features |
|---|---|
| **Home** | Hero section, live countdown timer, event previews, stats |
| **About** | Mission statement, timeline, skills grid |
| **Events** | Filter by type (All / Hackathon / Workshop / Contest) |
| **Team** | Profile cards with name, role, dept, bio |
| **Contact** | Form with validation, "Join Club" section, contact info |
