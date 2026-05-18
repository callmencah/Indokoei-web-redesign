# Indokoei International — Homepage

Homepage modern dan premium untuk **Indokoei International (IKI)**, perusahaan konsultan rekayasa infrastruktur Indonesia yang berdiri sejak 1992 dan didukung oleh Nippon Koei Co., Ltd. Jepang.

---

## 🚀 Tech Stack

| Layer      | Teknologi                          |
|------------|------------------------------------|
| Framework  | React 18 + TypeScript              |
| Bundler    | Vite 5                             |
| Styling    | Tailwind CSS 3 (custom config)     |
| Animation  | Framer Motion 11                   |
| Icons      | Heroicons v2 + Lucide React        |
| Font       | Playfair Display + Inter + Outfit  |

---

## 🎨 Design Decisions

### Color Palette
Berdasarkan brief wajib, dengan ekstensi untuk kedalaman visual:

```
Dark Green      : #2C653B  — Primary brand color (CTAs, accents)
Medium Green    : #568462  — Secondary (borders, body text accents)
Light Green     : #80A389  — Tertiary (hover states, meta text)
Very Light Green: #C0D1C4  — Subtle backgrounds, dividers
Off White       : #EAF0EB  — Main page background, text on dark
Dark BG         : #1A3D24  — Hero overlay, dark sections
Darkest         : #0F2318  — Footer, dark backgrounds
```

### Typography
- **Playfair Display** (Serif) — untuk headings, memberikan kesan premium, sophisticated, dan bertradisi kuat.
- **Inter** (Sans) — body text, clean dan highly readable di semua ukuran.
- **Outfit** (Modern Sans) — font accent untuk angka, label, tags — modern dan tegas.

### Design Philosophy
1. **Engineering + Nature**: Nuansa hijau bumi mencerminkan komitmen lingkungan dan kekokohan material.
2. **Glass Morphism**: Digunakan di navbar (on scroll) dan overlay hero untuk kesan modern.
3. **Micro-interactions**: Setiap card punya hover state yang terasa alami dan responsif.
4. **Parallax Hero**: Background image bergerak lebih lambat dari konten untuk depth effect.

---

## 📁 Folder Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx       # Sticky glass navbar + mobile menu
│   │   └── Footer.tsx       # 4-column footer + scroll-to-top
│   ├── sections/
│   │   ├── HeroSection.tsx       # Full-viewport hero + parallax
│   │   ├── StatsSection.tsx      # Animated counter strip
│   │   ├── AboutSection.tsx      # Split-layout about
│   │   ├── ServicesSection.tsx   # 8-card services grid
│   │   ├── ProjectsSection.tsx   # Filtered projects grid
│   │   ├── ClientsSection.tsx    # Infinite marquee logos
│   │   ├── AchievementsSection.tsx # Alternating timeline
│   │   └── ContactSection.tsx    # Form + map + contact info
│   └── ui/
│       ├── SectionHeading.tsx   # Reusable animated heading
│       ├── AnimatedCounter.tsx  # Count-up on scroll
│       ├── ProjectCard.tsx      # Project card with hover effects
│       └── ServiceCard.tsx      # Service card with icon
├── data/
│   ├── projects.ts      # 6 featured projects
│   ├── services.ts      # 8 service lines
│   ├── clients.ts       # 16 partners & clients
│   └── achievements.ts  # 7 milestone timeline
├── hooks/
│   └── useAnimatedCounter.ts  # Intersection observer counter hook
├── App.tsx
├── main.tsx
└── index.css
```

---

## 🏃 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## ✨ Features

- ✅ **Hero Section** — Parallax background, floating geometric shapes, animated text entrance
- ✅ **Stats Strip** — Animated count-up counters (32+ years, 500+ projects, etc.)
- ✅ **About Section** — Split layout dengan image badges dan value cards
- ✅ **Services Grid** — 8 service cards dengan hover reveal, icon animasi
- ✅ **Projects Showcase** — 6 proyek nyata dengan filter kategori
- ✅ **Clients Marquee** — Infinite scrolling logo wall, pause on hover
- ✅ **Timeline Milestones** — Alternating timeline dari 1992–2024
- ✅ **Contact Form** — Complete form dengan validation + Google Maps embed
- ✅ **Navbar** — Animated pill indicator, glass on scroll, mobile hamburger
- ✅ **Footer** — 4-column dengan scroll-to-top button
- ✅ **Scroll-to-top button** — Floating fixed button

---

## 🔮 Future Improvements

### Fungsionalitas
1. **CMS Integration** — Hubungkan ke Headless CMS (Sanity/Contentful) untuk konten projects, news
2. **Blog/News Section** — Tambah section untuk engineering insights dan project updates
3. **Multi-language** — ID/EN toggle (penting untuk klien internasional & JICA/ADB)
4. **Search & Filter Projects** — Search full-text + filter by year/province/sector
5. **Project Detail Pages** — Individual project pages dengan foto gallery

### Performance
6. **Image CDN** — Ganti Unsplash URLs ke CDN sendiri (Cloudinary/imgix)
7. **Lazy Loading** — React.lazy() per section untuk bundle splitting
8. **PWA** — Service worker untuk offline access
9. **Core Web Vitals** — Image optimization, font preloading, LCP optimization

### UX/Design
10. **Dark Mode** — Toggle dark/light mode
11. **Video Background** — Option video loop di hero untuk dampak lebih kuat
12. **3D Elements** — Three.js atau Lottie animations untuk engineering visuals
13. **Cursor Custom** — Custom engineering-themed cursor
14. **Page Transitions** — AnimatePresence page-level transitions

### Backend
15. **Contact Form API** — Backend/Netlify Function untuk kirim email real
16. **Analytics** — Google Analytics 4 + heatmap tracking
17. **SEO Sitemap** — Auto-generated sitemap.xml
