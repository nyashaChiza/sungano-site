# Sungano Marketing Website

**Sungano** is a savings group app for Zimbabweans — bringing trust and transparency to mukando, rounds, and group savings.

This repository contains the marketing/landing page website built with Next.js 16, TypeScript, and Tailwind CSS v4.

## What is this site?

A single-page marketing website with six sections:

1. **Hero** — Full-screen hero with phone mockup, CTA buttons, and the core value proposition
2. **How It Works** — Three-step visual explainer
3. **Features** — Six feature cards in a responsive grid
4. **Trust** — Testimonial + trust score visualization
5. **Download** — App download CTAs
6. **Footer** — Navigation links and brand info

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

```bash
npm run build
npm start
```

## Design System

- **Primary color:** `#1A7A4A` (Sungano green)
- **Display font:** Fraunces (serif, Google Fonts)
- **Body font:** DM Sans (sans-serif, Google Fonts)
- **Monospace:** JetBrains Mono (monetary amounts)

## Deploy

The site outputs fully static HTML and can be deployed to any static host:

- **Vercel:** `npx vercel`
- **Netlify:** drag the `.next/` build output
- **Self-hosted:** `npm run build && npm start`

For fully static export (no server required):

```js
// next.config.ts
const config = { output: 'export' }
```

Then run `npm run build` — output is in the `out/` directory.
