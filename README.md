# Santosh Turlapati — Portfolio

A responsive React + TypeScript portfolio built with Vite, Tailwind CSS and Framer Motion.

## Requirements
- Node.js 22.12 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```

## Pages
- `/` contains the introduction and about section.
- `/portfolio.html` contains skills, projects, experience, certifications, achievements, gallery, resume, and contact.

## Type-check and production build
```bash
npx tsc -b
npm run build
npm run preview
```

## Project notes
- The opening screen uses `public/images/santosh-cover.png`, supplied by the portfolio owner.
- Replace that image file to update the opening visual while keeping the same path.
- Project screenshots are used only where a relevant image exists in the supplied assets. Projects without screenshots use the component's visual fallback.
- Project cards use the supplied preview images, and certificate cards embed previews from the local PDF documents.
- The AI Smart Parking System is described as a basic working version; AI functionality is not claimed as implemented.
- Certificate credential IDs and internship/course durations are omitted where the supplied materials did not verify them.
