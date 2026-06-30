# 🏋️ Asia Fitness — Official Website

> **5.0★ Rated Gym in Anisabad, Patna, Bihar, India**  
> Train Hard. Transform Faster.

A modern, fully responsive single-page React website for **Asia Fitness**, built with Vite + React + Tailwind CSS v4.

---

## 🚀 Live Demo

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/asia-fitness)

---

## ✨ Features

- **Sticky Navbar** — Transparent-to-solid scroll effect, mobile hamburger menu, smooth-scroll navigation
- **Hero Section** — Full-screen gym background, animated glows, stats, and CTA buttons
- **Timings** — Morning & Evening batch cards with weekly schedule indicator
- **Pricing Plans** — Monthly / Quarterly / Yearly cards; clicking "Choose Plan" pre-fills the booking form
- **Gallery** — 8 AI-generated images in a responsive CSS grid with lightbox modal (prev/next)
- **Testimonials** — 6 review cards with star ratings and Google 5★ rating callout
- **Contact & Booking Form** — Two-column layout with Google Maps embed; controlled form with phone validation and success state
- **Footer** — Social icons (Instagram, Facebook, WhatsApp, YouTube), quick links, back-to-top

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite 8 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Icons | `lucide-react` + inline SVG brand icons |
| Font | Inter (Google Fonts) |

---

## 📁 Project Structure

```
asia-fitness/
├── public/
│   ├── favicon.svg          # Gym favicon
│   ├── hero-bg.png          # Hero background image
│   └── gallery-1..8.png     # Gallery images
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Timings.jsx
│   │   ├── Plans.jsx
│   │   ├── Gallery.jsx
│   │   ├── Testimonials.jsx
│   │   ├── Contact.jsx
│   │   ├── BookingForm.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── package.json
└── vercel.json
```

---

## 🏃 Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Install & Run

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/asia-fitness.git
cd asia-fitness

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

Output is in the `dist/` folder.

---

## 🌐 Deploy to Vercel

### Option 1 — Vercel CLI
```bash
npm i -g vercel
vercel
```

### Option 2 — GitHub Integration
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your GitHub repository
4. Vercel auto-detects Vite — click **Deploy**

No environment variables needed. The `vercel.json` handles SPA routing.

---

## 📞 Contact

**Asia Fitness Gym**  
Anisabad, Patna – 800002, Bihar, India  
📞 [+91 70040 59886](tel:+917004059886)  
💬 [WhatsApp](https://wa.me/917004059886)

---

© 2026 Asia Fitness, Patna. All rights reserved.
