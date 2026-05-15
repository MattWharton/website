# Executive Portfolio Website

Production-ready personal portfolio for senior technology leadership positioning, built with Next.js App Router, TypeScript, Tailwind CSS, shadcn-style UI components, and Framer Motion.

## Stack

- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS
- shadcn-style reusable UI primitives
- Framer Motion
- lucide-react icons
- next-themes for dark/light mode

## Quickstart

1. Install Node.js 20+.
2. Install dependencies:

```bash
npm install
```

3. Run locally:

```bash
npm run dev
```

4. Build and check:

```bash
npm run typecheck
npm run lint
npm run build
```

## Project Structure

- app: App Router pages, layout, global styles, metadata routes
- components: Reusable UI, shared layout, and section modules
- content: Typed editable content objects
- lib: Utilities
- public: Static assets (resume placeholder, OG image)

## Customization Guide

### 1) Replace placeholder profile data

Edit content/site.ts:

- Name, role, tagline, location
- Hero copy and CTAs
- Metrics, case studies, testimonials
- Contact links and calendar URL
- SEO title, description, site URL

This file is the primary source for all visible copy.

### 2) Add your real resume

- Replace public/resume.txt with your real PDF file.
- Update the hero CTA href in content/site.ts to /resume.pdf if needed.

### 3) Replace headshot placeholder

- Add your image under public, for example public/headshot.jpg.
- Update the About section component to use your image source.

### 4) Update OpenGraph image

- Replace public/og-image.svg with your preferred 1200x630 social image.
- Keep the path in content/site.ts as /og-image.svg or update it.

### 5) Accent color theming

Color tokens are in app/globals.css:

- --primary
- --ring
- background gradients and overlays

Keep hue and contrast consistent in both light and dark theme sections.

## Accessibility and Performance Notes

- Semantic HTML landmarks and heading hierarchy
- Keyboard focus states on interactive controls
- Skip-to-content link
- Dark/light mode with system preference detection
- Lightweight animations designed for executive audience

## SEO Included

- Metadata in app/layout.tsx
- OpenGraph and Twitter metadata
- JSON-LD Person schema
- app/sitemap.ts for sitemap.xml
- app/robots.ts for robots.txt

## Deployment

### Vercel

1. Push this repository to GitHub.
2. Import the repo in Vercel.
3. Keep default build settings (Next.js detected automatically).
4. Set NEXT_PUBLIC_BASE_PATH only if deploying under a subpath.

### GitHub Pages (static export)

This project is configured for static export in next.config.mjs.

1. Ensure output is set to export (already configured).
2. Set NEXT_PUBLIC_BASE_PATH to your repository path, for example /your-repo-name.
3. Build static output:

```bash
npm run build
```

4. Publish the out folder to GitHub Pages using your preferred workflow.

### Local pre-rendered preview

If you open out/index.html directly from the filesystem, Next.js asset URLs (including CSS) may not resolve correctly.
Serve the out folder over HTTP instead:

```bash
npm run build
npm run preview:export
```

PowerShell alternative without npm script:

```powershell
npx serve out -s
```

## Notes

- Contact form is client-side validated and opens the user email client using mailto.
- Replace placeholders in content/site.ts before sharing publicly.
