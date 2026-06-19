# Karthikeya Chukka — Developer Portfolio

A production-ready portfolio built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, GSAP, ShadCN-style UI primitives, Lucide icons, and React Three Fiber.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production

```bash
npm run build
npm start
```

The project is ready to import into Vercel with no custom build settings.

## Before publishing

1. Replace `public/Karthik_s_resume.pdf` with the final resume PDF. The site downloads it as `Karthikeya-Chukka-Resume.pdf`.
2. Copy `.env.example` to `.env.local` and add EmailJS credentials. Without credentials, the contact form gracefully opens the visitor's email client instead.
3. Update `metadataBase`, sitemap, robots, and structured-data URLs if the final deployment domain differs from `karthikeyachukka.vercel.app`.
4. Replace the general GitHub profile links on project cards with exact repository URLs when available.

## Keyboard shortcut

Use `Ctrl+K` (or `Cmd+K`) to open the command palette.
