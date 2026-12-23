# Artur Yediharov · Portfolio

My developer portfolio: a 3D landing page, case studies of my projects, and a working macOS-style desktop on laptops that turns into an iOS home screen on phones.

**[Open the portfolio](https://artur-yediharov.vercel.app)**

![Landing page of the portfolio](docs/screen)

## Highlights
- 3D scene with React Three Fiber, a Draco-compressed model and a self-hosted HDR environment
- A macOS-style desktop with a dock, Finder, windows, folders and draggable widgets that remember where they were left (Zustand)
- An iOS home screen on phones instead of the desktop
- A loading screen with real progress, and the desktop is lazy-loaded for a fast first paint
- One data file (`src/data/projects.ts`) feeds the landing page, Finder and the iOS views
- Light and dark theme

## Tech stack
React 19 · TypeScript · Vite · Three.js / React Three Fiber / drei · GSAP · Motion · Zustand + Immer · Tailwind CSS 4

## Project structure
```
src/
  data/     projects, profile and desktop content
  macOS/    the desktop: dock, Finder, windows, widgets
  ios/      the phone home screen
  store/    Zustand stores
  components/
resume/     source of the one-page resume in English and German (HTML)
```

## Run it locally
```bash
npm install
npm run dev
```
