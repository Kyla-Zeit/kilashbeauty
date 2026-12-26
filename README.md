# KilashBeauty — Website Concept

A lash studio website concept built with **Next.js, React, TypeScript, and Tailwind CSS**.

> **Portfolio concept:** This is a front-end concept demo. The booking form does not send messages or book appointments, and the studio address, phone number, ratings, and testimonials are sample content.

**[View the live demo](https://kyla-zeit.github.io/kilashbeauty/)**

## Features

- Responsive layout for desktop, tablet, and mobile
- Smooth-scroll navigation with a sticky header
- On-scroll reveal animations with a `prefers-reduced-motion` fallback
- Hero, services, gallery, sample testimonials, and contact sections
- Custom brand logo and gradient colour system
- Static export for GitHub Pages, including the `/kilashbeauty` base path for page assets

## Project structure

```text
kilashbeauty/
├── app/
│   ├── layout.tsx     # root layout and metadata
│   ├── page.tsx       # home page composition
│   └── globals.css
├── components/        # page sections, plus ui/ primitives
├── hooks/
├── lib/
│   └── basePath.ts    # prefixes public asset paths for GitHub Pages
├── public/            # images served by the exported site
├── next.config.mjs    # static export and base path configuration
├── postcss.config.mjs
└── package.json
```

## Run locally

Requirements: Node.js 20 or newer, and npm.

```bash
npm ci
npm run dev
```

Then open `http://localhost:3000/`.

## Build

```bash
npm run build
```

Next.js writes the static export to `out/`. A GitHub Actions workflow (`.github/workflows/pages.yml`) builds the site and deploys it to GitHub Pages on every push to `main`.

## Licence

No licence is granted for reuse of this code or content. The business name, logo, and photographs belong to their respective owners.
