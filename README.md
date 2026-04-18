# 🌙 NightCafe Studio Clone

A full-featured clone of [NightCafe Studio](https://creator.nightcafe.studio/) built with **React + Vite**. Includes all major pages, components, and interactive features.

## ✨ Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage — Hero, AI Models, Gallery, Challenges, Features, Community, FAQ |
| `/explore` | Community Gallery — Masonry grid, filters, tag cloud, search, image modal |
| `/create` | AI Art Studio — Prompt editor, model selector, style presets, generation simulation |
| `/pricing` | Pricing — Plan cards, billing toggle, comparison table, credit packs, FAQ |

## 🏗️ Tech Stack

- **React 18** — UI framework
- **Vite 5** — Build tool
- **React Router v6** — Client-side routing
- **Pure CSS** — Custom design system (no Tailwind / UI library)

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx       # Fixed nav with mobile hamburger
│   ├── Footer.jsx       # Multi-column footer
│   ├── ArtCard.jsx      # Masonry gallery card with hover overlay
│   ├── ArtModal.jsx     # Image detail modal
│   ├── FaqItem.jsx      # Accordion FAQ item
│   ├── BackToTop.jsx    # Scroll-to-top button
│   └── Toast.jsx        # Global toast notification (React Context)
├── pages/
│   ├── Home.jsx         # Full homepage
│   ├── Explore.jsx      # Gallery with filter/search/pagination
│   ├── Create.jsx       # AI art creation studio
│   └── Pricing.jsx      # Pricing & credit packs
├── data/
│   └── index.js         # All static data (artworks, models, plans, FAQs...)
├── App.jsx              # Router setup
├── main.jsx             # Entry point
└── index.css            # Full design system (dark theme)
```

## 🚀 Getting Started

### Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm run preview
```

## 🎨 Design System

- **Dark theme** — `#0f0f1a` background, `#1e1e32` cards
- **Accent** — Amber `#f5a623` (primary), Purple `#7c3aed` (secondary)
- **Typography** — Inter font (400–900 weights)
- **Layout** — CSS Grid + Flexbox, masonry columns
- **Responsive** — Mobile-first, breakpoints at 480 / 768 / 1024px

## 🔧 Key Features

- ✅ Masonry gallery with badges (🥇Daily Winner, 🥈Runner-up, 🤖Daily 5%)
- ✅ Image modal with prompt, tags, likes, author
- ✅ Gallery filtering: 11 sort modes + tag cloud + search + model filter
- ✅ Create studio: prompt editor, model pills, aspect ratios, style presets, sliders, advanced settings
- ✅ Generation simulation with progress bar animation
- ✅ Pricing toggle (Monthly / Quarterly / Annual) with live price switching
- ✅ Full feature comparison table (5 tiers)
- ✅ FAQ accordions on Home and Pricing
- ✅ Toast notifications (React Context)
- ✅ Sticky navbar with scroll blur effect
- ✅ Mobile hamburger menu
- ✅ Back-to-top button
- ✅ Page transitions via React Router scroll restoration

## 📦 Deploy on Enter

1. Push to GitHub
2. Open [enter.pro](https://enter.pro)
3. Connect your GitHub repo
4. Framework: **React (Vite)**
5. Build command: `npm run build`
6. Output directory: `dist`
7. Deploy 🚀
