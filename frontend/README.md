# CareerAI — Frontend

React 19 + Vite SPA for the CareerAI platform. Talks to the FastAPI backend over HTTP.

## Tech stack

| Layer        | Library / tool                                  |
| ------------ | ----------------------------------------------- |
| Framework    | React 19                                        |
| Build tool   | Vite 8                                          |
| Routing      | React Router v7                                 |
| Styling      | Tailwind CSS 4 + custom CSS-variable tokens      |
| Animation    | Framer Motion                                   |
| Icons        | Lucide React                                    |
| HTTP         | Axios                                           |
| Auth         | `@react-oauth/google` (Google OAuth)            |
| Font         | DM Sans (Google Fonts)                          |

## Routes

### Public (marketing site, no auth)

| Route             | Page                                                    |
| ----------------- | ------------------------------------------------------- |
| `/`               | Animated landing — hero with live typing chat demo, stats counters, interactive scenario picker, testimonial carousel, FAQ preview, gradient CTA |
| `/features`       | Feature deep-dives with sample UI mockups               |
| `/how-it-works`   | Vertical timeline walkthrough of the 3-step flow        |
| `/use-cases`      | Tailored sections for Students / Grads / Career Changers / Working Pros |
| `/faq`            | Categorized FAQ accordion (~20 questions across 5 groups) |
| `/login`          | Email/password + Google OAuth                           |

### Protected (require login)

| Route       | Page                                  |
| ----------- | ------------------------------------- |
| `/chat`     | AI mentor chat                        |
| `/roadmap`  | Personalized career roadmap           |
| `/jobs`     | Job recommendations                   |
| `/profile`  | User profile view                     |
| `/resume`   | Resume ATS analyzer                   |
| `/admin`    | Admin dashboard (password-gated)      |

Logged-in users hitting any public marketing route get redirected to `/chat`.

## Project layout

```
frontend/
├── src/
│   ├── App.jsx                 # Router + public/protected route gates
│   ├── main.jsx                # Vite entry
│   ├── index.css               # Design tokens (light + dark) + global styles + animation keyframes
│   ├── context/                # Auth, Profile, Theme providers
│   ├── services/api.js         # Axios client (reads VITE_API_URL)
│   ├── components/             # App-shell components (Chat, Sidebar, etc.)
│   │   └── landing/            # Marketing-only components (see below)
│   └── pages/                  # Route-level pages
├── public/                     # Static assets (chat-mockup.png, favicons)
├── vercel.json                 # SPA rewrite for Vercel
└── vite.config.js
```

### Marketing components — `src/components/landing/`

| Component                | What it does                                                       |
| ------------------------ | ------------------------------------------------------------------ |
| `MarketingNav`           | Sticky nav, shared across all public pages, with active-route highlight |
| `MarketingFooter`        | Shared footer with link columns                                    |
| `Section`                | Layout wrapper with built-in `whileInView` fade-up                  |
| `SectionHeader`          | Badge + title (with optional gradient accent) + subtitle           |
| `AnimatedCounter`        | Number counts from 0 → target when scrolled into view              |
| `FAQAccordion`           | `AnimatePresence`-driven accordion                                 |
| `TestimonialCarousel`    | Auto-rotating carousel; pause-on-hover; manual dots                |
| `ChatPreviewDemo`        | Hero-side chat that types out a scripted conversation on loop      |
| `InteractiveDemo`        | Pick-a-scenario card → reveals a scripted AI response              |
| `FeatureGrid`            | Grid of feature cards with stagger + hover lift                    |
| `GradientBlur`           | Decorative animated blobs behind hero/philosophy sections          |

All marketing components read from the design-token CSS variables in `index.css`, so dark mode works automatically without touching any component.

### Accessibility

- Accordions are `<button>` triggers with `aria-expanded` / `aria-controls`.
- Carousel pauses on hover and exposes prev/next buttons.
- Heavy motion respects `prefers-reduced-motion` via `framer-motion`'s `useReducedMotion`.

## Local development

```bash
npm install
npm run dev
```

Then visit `http://localhost:5173`. Vite ships with HMR.

### Environment variables

Copy `.env.example` to `.env`:

| Variable                 | Required | Description                                  |
| ------------------------ | -------- | -------------------------------------------- |
| `VITE_API_URL`           | ✅       | Backend base URL (e.g. `http://localhost:8000`) |
| `VITE_GOOGLE_CLIENT_ID`  | ✅       | OAuth client ID for Google sign-in           |

Variables prefixed with `VITE_` are exposed to the client at build time.

## Available scripts

| Command              | What it does                                |
| -------------------- | ------------------------------------------- |
| `npm run dev`        | Start Vite dev server on port 5173          |
| `npm run build`      | Production build to `dist/`                 |
| `npm run preview`    | Serve the production build locally          |
| `npm run lint`       | Run ESLint                                  |

## Deployment

Configured for **Vercel** out of the box — `vercel.json` rewrites all routes to `/index.html` so the SPA's client-side routing works for direct hits to `/features`, `/faq`, etc.

Set `VITE_API_URL` (and `VITE_GOOGLE_CLIENT_ID`) in the Vercel project's Environment Variables, then deploy. See the root [`README.md`](../README.md) for end-to-end deploy steps including the backend.
