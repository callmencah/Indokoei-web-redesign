# Indokoei Web Redesign

![Indokoei Web Redesign](src/assets/hero.png)

A modern, professional, and fully responsive website redesign for **Indokoei International**, a leading infrastructure engineering consulting firm in Indonesia backed by Nippon Koei Co., Ltd.

## Tech Stack

This project is built using modern frontend technologies to ensure high performance, maintainability, and seamless user experience:

- **React 18**: The core UI library for building dynamic component-based interfaces.
- **Vite**: Next-generation frontend tooling used for fast compilation, optimized builds, and a superior developer experience.
- **TypeScript**: Adds static typing to JavaScript, ensuring robust code quality and fewer runtime errors.
- **Tailwind CSS**: A utility-first CSS framework used for rapid, highly customizable styling and responsive layout creation.
- **Framer Motion**: A production-ready animation library for React, utilized to create smooth scroll reveal effects, micro-interactions, and modal transitions.
- **Heroicons**: Beautiful, clean SVG icons used consistently across the application.

## Design Decisions

The redesign focuses on projecting a **premium, reliable, and professional** image befitting an engineering consultant with over 30 years of experience. 

1. **Color Palette:**
   - We utilized a harmonious green palette derived from Indokoei's brand identity. 
   - **Dark Green (`#2C653B`)** serves as the primary accent, grounding the design in reliability and growth.
   - **Off-White (`#EAF0EB`)** is used as the primary background color instead of stark white, reducing eye strain and giving the site an elegant, architectural feel.
   
2. **Typography & Layout:**
   - **Inter / Sans-Serif:** Clean, highly legible sans-serif typography ensures that technical descriptions and long-form text are easily readable.
   - **Glassmorphism:** Subtle glassmorphism effects (translucent backgrounds with blur) are applied to floating elements like the Navbar and Project Cards to create depth without visual clutter.
   
3. **Bilingual Support (I18n):**
   - The site is fully localized with a custom lightweight context-based translation system (`LanguageContext.tsx`).
   - Content seamlessly switches between **English (EN)** and **Bahasa Indonesia (ID)** dynamically without full page reloads, covering the Navigation, Hero section, static arrays (like Services and Projects), and even Legal Modal policies.
   
4. **Component Architecture:**
   - The UI is broken down into isolated, reusable semantic sections (`HeroSection`, `AboutSection`, `ProjectsSection`, etc.).
   - Data is decoupled from the components (`src/data/*.ts`) to ensure the content can be updated effortlessly without modifying the structural code.

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/callmencah/Indokoei-web-redesign.git
   ```
2. **Install dependencies**
   ```bash
   npm install
   ```
3. **Run the development server**
   ```bash
   npm run dev
   ```
4. **Build for production**
   ```bash
   npm run build
   ```
