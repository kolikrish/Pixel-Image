# Pixel Image

Pixel Image is a cinematic portfolio site built with Next.js. It combines a full-screen landing animation, video-led hero section, pixelated image reveals, smooth scrolling, and animated route transitions for a digital design agency concept.

## Overview

The site is designed around bold monochrome layouts, large editorial typography, motion-heavy image treatment, and compact project pages. It currently includes:

- Home page with landing animation, selected works, and scroll-based image rows
- Agency page with a dark studio-style landing layout
- Works page with an image-led project index
- Canvas pixel reveal component for project imagery
- GSAP animations and Lenis smooth scrolling
- Animated route overlay for internal navigation

## Tech Stack

- Next.js 16
- React 19
- Tailwind CSS 4
- GSAP
- Lenis
- SplitType

## Project Structure

```txt
src/app
  page.js              Home page
  agency/page.jsx      Agency landing page
  works/page.jsx       Works landing page
  layout.js            Root layout and global providers
  globals.css          Global styles and shared button/transition styles

src/components
  Hero.jsx             Video hero section
  LandingAnimation.jsx Intro image animation
  Works.jsx            Selected works section
  PixelImage.jsx       Canvas-based pixel reveal image wrapper
  ScrollAnimation.jsx  Scroll-driven image rows
  TransitionOverlay.jsx Route transition overlay
  AnimatedLink.jsx     Navigation link with transition trigger
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

Build for production:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

## Notes

The dev script uses webpack:

```json
"dev": "next dev --webpack"
```

This avoids a Turbopack dev-server panic seen in this project while keeping production builds on the standard Next.js build path.

Images live in `public/works` and `public/images`. New visual sections should reuse the same image-led, high-contrast style so the site feels consistent across routes.
