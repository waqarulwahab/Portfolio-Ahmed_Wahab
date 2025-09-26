# Ahmed Wahab — Portfolio (React + Vite + TypeScript)

A professional, minimal, responsive portfolio with subtle 3D elements and smooth animations.

- Tech: React, TypeScript, Vite, Tailwind CSS, Framer Motion, React Router, React Three Fiber + Drei
- Data-first: All profile/projects/experience/certificates data lives in `src/data/` as `.tsx` modules
- Assets: Images served from `public/` (`/profile/`, `/certificates/`)

## Quick Start

1. Install dependencies
```bash
npm install
```

2. Run the dev server
```bash
npm run dev
```
Open the URL printed by Vite (usually http://localhost:5173).

3. Build for production
```bash
npm run build
```

4. Preview the production build
```bash
npm run preview
```

## Project Structure

```
web/
├─ index.html
├─ vite.config.ts
├─ tsconfig.json
├─ postcss.config.js
├─ tailwind.config.ts
├─ public/
│  ├─ profile/profile_photo.jpg
│  └─ certificates/*.jpg
└─ src/
   ├─ index.css                 # Tailwind entry
   ├─ main.tsx                  # React entry
   ├─ App.tsx                   # Router + page transitions
   ├─ components/
   │  ├─ Navbar.tsx
   │  ├─ Footer.tsx
   │  └─ ThreeHero.tsx          # 3D hero (react-three-fiber)
   ├─ pages/
   │  ├─ Home.tsx
   │  ├─ About.tsx
   │  ├─ Skills.tsx
   │  ├─ Projects.tsx
   │  ├─ Experience.tsx
   │  ├─ Certificates.tsx
   │  └─ Contact.tsx
   └─ data/
      ├─ profile.tsx
      ├─ skills.tsx
      ├─ projects.tsx
      ├─ experience.tsx
      └─ certificates.tsx
```

## Where to Edit Content

- Profile, education, summary: `src/data/profile.tsx`
- Skills and icons: `src/data/skills.tsx`
- Projects: `src/data/projects.tsx`
- Experience: `src/data/experience.tsx`
- Certificates (image paths and titles): `src/data/certificates.tsx`

Place new images in `public/` (e.g. `/public/projects/...`) and reference them with absolute paths like `/projects/my_app.png`.

## Theming & Design

- Tailwind base theme lives in `tailwind.config.ts` — update colors/fonts there.
- Global styles are in `src/index.css`.
- Animations use Framer Motion — see examples in `src/pages/*` and transitions in `src/App.tsx`.
- 3D hero uses `@react-three/fiber` and `@react-three/drei` — edit `src/components/ThreeHero.tsx`.

## Deploy

The app is a static site. You can deploy the `dist/` folder to any static host.

Common options:
- Netlify: drag-and-drop `dist/` or link the repo and set build: `npm run build`, publish: `dist`
- Vercel: import the project, it detects Vite + React automatically
- GitHub Pages: use `npm run build` and publish `dist/` via Actions or `gh-pages`

## Notes

- Routing uses `BrowserRouter`. If deploying to a server that doesn’t fallback to `index.html`, set up a SPA rewrite (e.g. Netlify `_redirects`).
- Images are lazy-loaded in gallery components via native `loading="lazy"`.
- Pages are code-split via `React.lazy` for faster initial load.

## TODO / Ideas

- Add a dedicated Projects detail page with screenshots per project.
- Add language toggle (English/Urdu) for sections like Profile/About.
- Integrate a contact form with email service (e.g. EmailJS) or backend endpoint.
- Add a light theme and theme toggle.
