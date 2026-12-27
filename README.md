# BIKASH EXPRESS — Immersive Developer Portfolio

An interactive railway journey through the work, skills and career profile of Bikash Sah.

## Experience
- Cinematic railway arrival screen and board-the-train interaction
- Procedural 3D railway environment built with Three.js and React Three Fiber
- Mouse-wheel, keyboard-arrow and clickable station navigation
- Developer identity, technical skills, project yard, resume and contact stops
- Optional visitor-controlled onboard soundtrack
- Responsive layout and reduced-motion support

## Stack
React 19, TypeScript, Vite, Three.js, React Three Fiber, Drei, Framer Motion, Howler and Lucide.

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Personal assets to add before deployment
1. Add the latest resume PDF at `public/Bikash_Sah_Resume.pdf`.
2. Add an owned/licensed soundtrack at `public/audio/railway-ambience.mp3`.
3. Replace the procedural 3D placeholders with optimized GLB models and animations for a realistic train, station, person, mountains, river and bridge.
4. Verify project demo URLs and contact details.

## Deployment
Netlify, Vercel or Render static hosting. Build command: `npm run build`; output directory: `dist`.

## Current prototype scope
The first playable version uses procedural 3D geometry. It establishes the journey, interactions and portfolio content; it is not yet a photorealistic asset production. The scene is structured for a later Blender/GLB asset pass.