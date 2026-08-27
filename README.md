# Chore Quest

A retro arcade / neon Progressive Web App that turns chores into quests. Built with React 18 + TypeScript + Vite.

![Made with](https://img.shields.io/badge/React-18-00f0ff?style=for-the-badge) ![PWA](https://img.shields.io/badge/PWA-yes-39ff14?style=for-the-badge)

## Features

- Floating "+" FAB to add chores (name, category, points with ±10 stepper)
- Predefined categories: General, Abu, Home, Myself, Uncle (+ custom)
- Tap a chore to award points with a confetti burst and coin sound
- Group by category with colored accent bars + filter chips
- Archive modal: history grouped by date with per-day totals
- Web Audio API sound effects (no asset files)
- Mute toggle (🔊/🔇)
- localStorage persistence
- PWA with `autoUpdate` service worker, installable, iOS Add-to-Home-Screen hint

## Run

```bash
npm install
npm run dev      # development (http://localhost:5173)
npm run build    # production build → dist/
npm run preview  # preview the production build (http://localhost:4173)
```

## Stack

- React 18 + TypeScript + Vite
- vite-plugin-pwa (Workbox)
- Web Audio API (no audio files)
- Google Fonts: Press Start 2P + VT323

## License

MIT
