# Better Fence Website

Premium marketing site for [BetterFenceWebsite.com](https://betterfencewebsite.com) — a website design studio serving established fence contractors.

Built with **React + Vite**. Designed for instant deployment on **Vercel**.

---

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Deploy to Vercel (Recommended)

### Option 1: GitHub → Vercel (Auto-deploy)

1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the GitHub repo
4. Vercel auto-detects Vite — click **Deploy**
5. Custom domain: Add `betterfencewebsite.com` in Vercel dashboard → Settings → Domains

### Option 2: Vercel CLI

```bash
npm i -g vercel
vercel
```

### Option 3: Netlify

```bash
npm run build
# Upload the `dist/` folder to Netlify
```

---

## Project Structure

```
src/
├── main.jsx              # Entry point
├── App.jsx               # Root component + page routing
├── styles.css            # Global design system
├── components/
│   ├── Nav.jsx           # Navigation bar
│   ├── Footer.jsx        # Site footer
│   ├── MockupModal.jsx   # Lead capture modal
│   └── shared.jsx        # FadeIn, icons, CTABand, BrowserMockup
└── pages/
    ├── HomePage.jsx       # Landing page
    ├── WorkPage.jsx       # Case studies
    ├── ApproachPage.jsx   # Philosophy, process, team
    ├── PricingPage.jsx    # Plans, comparison, FAQ
    └── ClientsPage.jsx    # Testimonials
```

---

## Customization

### Content
All copy, pricing, testimonials, and team info are defined as constants at the top of each page file. Edit directly — no CMS needed.

### Colors & Typography
Design tokens are CSS custom properties in `src/styles.css` under `:root`. Key variables:
- `--ac` — Accent gold (`#C8A864`)
- `--bg` — Background black (`#0C0B09`)
- `--sf` — Serif font (Playfair Display)
- `--sn` — Sans font (DM Sans)

### Adding Form Submission
The mockup modal (`MockupModal.jsx`) currently logs form state. To connect a backend:

```jsx
// In MockupModal.jsx, replace the submit handler:
const handleSubmit = async () => {
  await fetch('/api/lead', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form),
  })
  setDone(true)
}
```

Recommended services: **Formspree**, **ConvertKit**, **HubSpot**, or a custom Vercel serverless function.

---

## Tech Stack

- **React 18** — UI framework
- **Vite 5** — Build tool
- **CSS Custom Properties** — Design system
- **Google Fonts** — Playfair Display + DM Sans
- **Intersection Observer** — Scroll animations

No external UI libraries. No Tailwind. No CSS-in-JS. Just clean, hand-written code.

---

## License

Private. All rights reserved.
