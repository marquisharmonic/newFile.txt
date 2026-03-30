# Purpose Portal — MAEx

**Marquis Alan Experience LLC**
**Core transformation: Paralysis → Momentum**
**Price: $1,500 (Stripe-gated)**
**Target: Executives and entrepreneurs at $100K–$10M revenue**

---

## Overview

Purpose Portal is a mobile-first React PWA that guides users through a structured 3-phase transformation experience. Built with a clean, premium aesthetic inspired by Venmo/Substack — bright, never dark or heavy.

---

## Design System

| Token | Hex |
|-------|-----|
| White | `#FFFFFF` |
| Off-white | `#F8F7F4` |
| Red | `#C62828` |
| Black | `#1A1A1A` |
| Gold | `#D4A017` |

- **Font**: Inter (Google Fonts)
- **Max width**: 480px centered
- **Animations**: Framer Motion, subtle and fluid
- **Navigation metaphor**: Neural network nodes and synaptic pathways

---

## Tech Stack

- **Vite** `^5.4.0` — build tool
- **React 18** `^18.3.1` — UI library
- **React Router v6** `^6.26.0` — client-side routing
- **Framer Motion** `^11.11.0` — animations
- **Tailwind CSS v3** `^3.4.17` — utility CSS (pinned to v3 for config stability)
- **vite-plugin-pwa** — PWA manifest + service worker
- **Stripe** — payment gate (placeholder, wire up with your keys)
- **Anthropic Claude API** — AI content (placeholder, wire up with your key)

---

## 3-Phase Architecture

### Phase 1 — Mental Reset (Screens 1–3)
Name the exact crisis. Clear defense patterns. Produce Genesis Block.

### Phase 2 — Capacity Matrix (Screens 4–5)
Assess skills, background knowledge, commitment level, and intentions. Visual 2x2 matrix output.

### Phase 3 — Command Center (Screens 6–10)
Gamified framework selection, 7-day sprint commitment, daily check-ins, results reflection, and conversion.

---

## 10 Screens

| # | Route | Screen | Phase |
|---|-------|--------|-------|
| 1 | `/` | The Hit — Landing, 3-second recognition, $1,500 CTA | Entry |
| 2 | `/diagnose` | Pre-Diagnosis Nodes — Neural network, 3 interactive nodes | Phase 1 |
| 3 | `/reset` | Guided Mental Reset — MAEx methodology, Genesis Block output | Phase 1 |
| 4 | `/matrix` | Capacity Matrix Input — 4 input sections | Phase 2 |
| 5 | `/matrix/results` | Capacity Matrix Results — Gold/black visual matrix | Phase 2 |
| 6 | `/framework` | Framework Selection — 3 cards matched to matrix | Phase 3 |
| 7 | `/sprint` | Sprint Commitment — 7-day preview, hold-to-commit | Phase 3 |
| 8 | `/checkin` | Daily Check-In — Progress tracker, daily tactical prompt | Phase 3 |
| 9 | `/reflect` | Results & Reflection — Win summary, instinct validation | Phase 3 |
| 10 | `/convert` | Conversion — Next journey preview, MAEx community | Phase 3 |

---

## 3 Diagnosis Paths (Node-based)

1. **IDENTITY** — "Who am I in this AI/Web3 world?"
2. **ACTIVATION + ELIMINATION** — "What do I keep vs. what do I kill?" (Destroyer + CQB)
3. **MIND AS MECHANISM** — "Am I running my mind, or is it running me?"

---

## 3 Frameworks (matched to Capacity Matrix)

| Framework | Best for |
|-----------|----------|
| Identity Matrix | Identity-first leaders needing realignment |
| Destroyer + CQB | High-load operators needing ruthless focus |
| Neural Deploy | Strategic thinkers with cognitive drag |

---

## 6 Build Steps

### Step 1 — Project Scaffolding
Files: `package.json`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`, `src/index.css`, `src/context/AppContext.jsx`, `src/hooks/usePaymentGate.js`

### Step 2 — Screens 1 and 2
Files: `src/screens/Landing.jsx`, `src/screens/PreDiagnosis.jsx`, `src/components/NeuralBackground.jsx`, `src/components/NeuralNetwork.jsx`

### Step 3 — Screen 3 (Guided Mental Reset)
Files: `src/screens/MentalReset.jsx`, `src/components/ProgressBar.jsx`

### Step 4 — Screens 4 and 5 (Capacity Matrix)
Files: `src/screens/MatrixInput.jsx`, `src/screens/MatrixResults.jsx`, `src/components/MatrixCell.jsx`

### Step 5 — Screens 6 through 8 (Command Center)
Files: `src/screens/FrameworkSelect.jsx`, `src/screens/SprintCommit.jsx`, `src/screens/DailyCheckin.jsx`

### Step 6 — Screens 9 and 10 + README
Files: `src/screens/Reflection.jsx`, `src/screens/Conversion.jsx`, `README.md`

---

## Setup and Development

### Prerequisites
- Node.js v18+ (tested on v22.22.0)
- npm v9+ (tested on v10.9.4)

### Install
```bash
npm install
```

### Dev server
```bash
npm run dev
# Opens at http://localhost:5173
```

### Production build
```bash
npm run build
npm run preview
```

---

## Wiring Up Stripe

1. Create a Stripe account at stripe.com
2. Create a Payment Link for $1,500 (one-time)
3. Copy the checkout URL
4. Create a `.env` file:
```
VITE_STRIPE_CHECKOUT_URL=https://buy.stripe.com/your-link-here
```
5. Update `src/hooks/usePaymentGate.js`:
```js
const handleCheckout = () => {
  window.location.href = import.meta.env.VITE_STRIPE_CHECKOUT_URL
}
```
6. Set up a Stripe webhook to mark isPaid after payment success (requires backend)

### MVP workaround (no backend)
Use Stripe Payment Links with a success redirect URL pointing to `/diagnose?paid=true`, then check for that query param on mount to set `isPaid`.

---

## Wiring Up Claude API

1. Get an Anthropic API key at console.anthropic.com
2. Add to `.env`:
```
VITE_ANTHROPIC_API_KEY=sk-ant-...
```
3. Replace hardcoded content in `src/screens/MentalReset.jsx` and `src/screens/DailyCheckin.jsx` with API calls to `claude-sonnet-4-6`
4. Recommended: proxy API calls through a backend to keep the key server-side

---

## PWA Notes

The app is configured as a Progressive Web App. Users can install it from Chrome/Safari on mobile. Replace placeholder icons in `public/icons/` with MAEx-branded assets (192x192 and 512x512 PNG).

---

## Deployment

**Vercel** (recommended):
```bash
npx vercel
```

**Netlify**:
```bash
npm run build
npx netlify deploy --prod --dir=dist
```

**Custom server**: Serve the `dist/` folder. Configure all routes to redirect to `index.html` for client-side routing.

---

## Duplicating for New Customers

This repo is designed to be duplicatable for new MAEx products:

1. Clone this repo
2. Update `CONTENT` in `src/screens/MentalReset.jsx` with new phase copy
3. Update `DAILY_PROMPTS` in `src/screens/DailyCheckin.jsx`
4. Update `FRAMEWORKS` in `src/screens/FrameworkSelect.jsx`
5. Update `SPRINT_DAYS` in `src/screens/SprintCommit.jsx`
6. Update landing copy in `src/screens/Landing.jsx`
7. Wire in new Stripe Payment Link
8. Deploy

---

*Purpose Portal — Built for MAEx, Marquis Alan Experience LLC*
