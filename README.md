# GfG Campus Club Website

[![CI](https://github.com/thanishta1971/gfg-campus-club-v2/actions/workflows/ci.yml/badge.svg)](https://github.com/thanishta1971/gfg-campus-club-v2/actions/workflows/ci.yml)

A responsive single-page website for a GeeksforGeeks campus coding club, built with React and React Router. It brings the club's events, leaderboard, learning roadmaps and team information together in one place.

![Home page with the club introduction and key numbers](docs/screenshots/home.png)

> **Project status:** this is a frontend project with sample content. There is no backend, so the registration and contact forms do not send or store submissions, and the AI tutor cannot return answers yet. See [Current limitations](#current-limitations).

## Problem

Campus clubs often share events, study material and results across chat groups and social posts, where they are easy to miss and hard to find again. This site gives students one place to see what is coming up, where to start learning and how to get involved.

## Features

| Page | What it does |
| --- | --- |
| **Home** | Introduction, event countdown, upcoming events, and blog cards with votes saved in the browser |
| **About** | Club mission, timeline and skills |
| **Events** | Filter by hackathon, workshop or contest, and open a registration form |
| **Leaderboard** | Filter members by level, and sort by points, events or contests |
| **Resources** | Step-by-step roadmaps for DSA, web development and machine learning, with curated links |
| **Team** | Member profiles |
| **AI Tutor** | Chat interface for DSA questions, with suggested prompts (interface only for now) |
| **Contact** | Validated form that saves a draft as you type and restores it later, plus FAQs |

Every page also has a blue-light filter and a reminder to take a break every 50 minutes.

## Tech stack

| Area | Technology |
| --- | --- |
| UI | React 18 with function components and hooks |
| Routing | React Router 6 |
| Styling | Plain CSS with custom properties |
| Browser storage | `localStorage` for votes and contact drafts |
| Build | Create React App (`react-scripts` 5) |
| Tests | Jest and React Testing Library |
| CI | GitHub Actions |
| Hosting configuration | Vercel |

## Architecture

```mermaid
flowchart TD
    Index["index.js"] --> App["App.js<br/>router and shared layout"]
    App --> Shared["Shared components<br/>Navbar, Footer, BlueLightGuard, ScrollToTop"]
    App --> Pages["Pages<br/>one per route"]
    Pages --> UI["Reusable components<br/>EventCard, CountdownTimer"]
    Pages --> Data["Sample data<br/>arrays in the page files"]
    Pages <--> Storage[("localStorage<br/>votes and drafts")]
```

- The whole app runs in the browser. Each page keeps its own state with React hooks.
- Each component has its own CSS file. Shared colors, fonts and utility classes are in `global.css`.
- `vercel.json` sends every path to `index.html`, so opening or refreshing a page such as `/events` works.

### Folder structure

```text
.
├── .github/workflows/ci.yml   # Tests and build
├── docs/screenshots/
├── public/index.html          # HTML page and fonts
├── src/
│   ├── components/            # Navbar, footer, cards, timer, filter
│   ├── pages/                 # One component and CSS file per page
│   ├── styles/global.css      # Design variables and utility classes
│   ├── App.js                 # Routes and shared layout
│   ├── App.test.js            # Tests
│   ├── setupTests.js          # Test setup
│   └── index.js               # Entry point
├── package.json
└── vercel.json                # Single-page app routing on Vercel
```

## Getting started

You need [Node.js](https://nodejs.org/) 18 or newer.

```bash
git clone https://github.com/thanishta1971/gfg-campus-club-v2.git
cd gfg-campus-club-v2
npm install
npm start
```

Open http://localhost:3000.

| Command | Purpose |
| --- | --- |
| `npm start` | Start the development server |
| `npm test` | Run the tests |
| `npm run build` | Create a production build in `build/` |

**Environment variables:** none are needed.

**API:** the project does not have its own API.

## Tests

The tests cover every route, home page event buttons, event filters, leaderboard sorting, vote storage, contact form validation, and saving, restoring and clearing drafts. GitHub Actions runs them and builds the site on every push to `main` and every pull request.

## Deployment

There is no public demo yet. To deploy on Vercel, import the repository and keep the default Create React App settings. Other static hosts also work if they serve `index.html` for unknown paths.

## Screenshots

| Events | Leaderboard |
| --- | --- |
| ![Event cards with type filters](docs/screenshots/events.png) | ![Top three members on a podium](docs/screenshots/leaderboard.png) |

| Resources | Home on a phone |
| --- | --- |
| ![Learning roadmap with weekly steps](docs/screenshots/resources.png) | <img src="docs/screenshots/home-mobile.png" alt="Home page on a phone" width="260"> |

## Current limitations

- **Sample content:** the events, members, statistics and blog posts are examples written in the page files. The event dates have passed, so the countdown shows zero.
- **Forms:** the registration and contact forms show a success message, but nothing is sent or saved on a server.
- **AI tutor:** the page calls the Claude API directly from the browser without an API key, so requests fail. A key must never be placed in frontend code. This feature needs a small server-side endpoint.
- **Votes:** these are stored per browser and are not shared between visitors.

## Future improvements

- Add a server-side endpoint for the AI tutor that keeps the API key private and limits usage
- Add a backend and database for events, registrations and messages
- Move sample data out of the page components
- Add a "page not found" screen
- Improve accessibility: link form labels to their fields, and add keyboard support to the dialogs
- Move from Create React App, which is deprecated, to Vite
