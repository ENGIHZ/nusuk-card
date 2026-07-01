# Nusuk Card — Hackathon Prototype

A clickable, front-end-only prototype of the future Nusuk Card experience —
the journey of a pilgrim from arrival through the end of Hajj, plus an
operator-side admin view.

**Not a real banking, government, or payments system.** No backend, no
auth, no database — everything is mocked in `src/lib/mockData.js` and
lives in React state only (nothing persists on refresh).

## Stack

- React 18 + Vite
- Tailwind CSS (custom design tokens)
- Framer Motion (transitions & micro-animations)
- lucide-react (icons)

## Run it locally

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

## Build for production

```bash
npm run build     # outputs to dist/
npm run preview   # serve the production build locally to double-check it
```

## Deploy to Vercel

This repo is ready to import as-is — `vercel.json` and the standard Vite
layout mean Vercel auto-detects everything.

**Option A — Vercel dashboard:** push this folder to a GitHub repo, then
"Add New Project" on vercel.com and import it. Framework preset: **Vite**.
Build command: `npm run build`. Output directory: `dist`. No environment
variables are needed.

**Option B — Vercel CLI:**
```bash
npm i -g vercel
vercel        # first deploy, follow the prompts
vercel --prod # promote to production
```

## Pages

| Route (tab) | File | What it does |
|---|---|---|
| Landing | `src/pages/Landing.jsx` | Hero, brief explanation, "Start Journey" CTA |
| Home | `src/pages/Home.jsx` | Balance, recent transactions, Add Funds + Support |
| Journey | `src/pages/Journey.jsx` | The 7-step card lifecycle: receive card, add funds, transport, restaurant, hotel, view history, refund |
| Card | `src/pages/CardPage.jsx` | Card visual, freeze/unfreeze, reveal number, card details |
| Alerts | `src/pages/Alerts.jsx` | Mocked notification feed, mark-as-read |
| Profile | `src/pages/Profile.jsx` | Pilgrim details, preference toggles, sign out (returns to Landing) |
| Admin | `src/pages/Admin.jsx` | Stat cards, a weekly volume chart, and a transactions table across all pilgrims |

Routing is plain `useState` in `App.jsx` — there's no client-side router
dependency, since every "page" is really just a mocked view with no
real URLs to deep-link to.

## The payment flow

Every place money moves — Add Funds on Home, and every step of the
Journey that isn't just "view" or "receive card" — opens the same
`PaymentSheet` component:

- **Add Funds**: choose a method (Apple Pay / mada / Visa / Mastercard) →
  pick a preset amount or enter a custom one → review (current balance,
  amount, fees, method, total) → processing → success, with the balance
  counting up live.
- **Any fixed-amount payment or refund**: review → processing → success,
  same visual language, no method step (always paid from the card).

`TransactionHistorySheet` shows the full mocked history (merchant,
category icon, amount, time, status, payment method) and backs both the
Journey's "View Transaction History" step and Home's "See all".

## Project structure

```
src/
  components/
    layout/
      Layout.jsx           App shell: header + sidebar/tab bar + page transitions
      Navigation.jsx        Header, mobile bottom tab bar, desktop sidebar
      PageContainer.jsx     Consistent width/padding + fade-in wrapper + page title row
    ui/
      Button.jsx             primary / bronze / outline / ghost / danger, 3 sizes, loading state
      Card.jsx                Surface component + Card.Header (eyebrow/title/action)
      ProgressIndicator.jsx   "Journey Rail" — stepped timeline
      AnimatedNumber.jsx      Springs a number/currency value toward its target
      SuccessOverlay.jsx      Spring-in checkmark modal (used for card activation)
      PaymentSheet.jsx        The Add Funds + payment/refund flow, shared everywhere
      TransactionHistorySheet.jsx  Full transaction history, shared everywhere
      ToastProvider.jsx       Global toast notifications (useToast() hook)
  lib/
    mockData.js              All mocked data: nav items, pilgrim, journey steps,
                              payment methods, transactions, alerts, admin stats
  pages/
    Landing.jsx, Home.jsx, Journey.jsx, CardPage.jsx, Alerts.jsx,
    Profile.jsx, Admin.jsx
  App.jsx                    Routing + page composition
  index.css                  Tailwind layers, focus states, reduced-motion support
```

## Design system

| Token | Value | Use |
|---|---|---|
| `ink` | `#14141C` | Primary text, dark surfaces |
| `paper` | `#FAF9F5` | App background |
| `stone` / `stone-dark` | `#E8E4DC` / `#D8D3C8` | Borders, subtle fills |
| `slate` / `slate-light` | `#6B6B76` / `#9C9CA6` | Secondary / tertiary text |
| `bronze` / `bronze-light` / `bronze-dark` | `#B08D57` / `#D4B483` / `#8C6D3F` | Signature accent |
| `emerald` / `emerald-light` | `#1F6F54` / `#2E8B6B` | Completed states, confirmations |

**Type:** `Manrope` (display/headings), `Inter` (body), `IBM Plex Mono`
(card numbers, IDs, amounts).

## Verification performed on this build

This environment has no outbound network access, so `npm install` and a
real `vite build` / Vercel deploy couldn't be run here. Instead, every
file was checked with esbuild (already present locally):

- Every `.jsx`/`.js` file parses with no syntax errors.
- The full import graph from `src/main.jsx` resolves cleanly (all local
  relative imports are correct; only the npm packages themselves —
  `react`, `framer-motion`, `lucide-react` — are unresolved locally,
  which is expected before `npm install`).

Once you run `npm install && npm run build` yourself (or let Vercel do
it), it should build without errors. If anything does come up, it'll be
a version mismatch in `package.json`, not a structural issue in the code.
