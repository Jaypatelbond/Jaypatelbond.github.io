# Jay Patel — Portfolio

Personal portfolio of Jay Patel, Senior Android Engineer.

**Live site:** [jaypatelbond.in](https://jaypatelbond.in)

## Stack

React, TypeScript and Tailwind CSS on Vite, with [Motion](https://motion.dev) for animation, [Lenis](https://lenis.darkroom.engineering) for smooth scrolling and a hand-written WebGL shader for the hero background. Deployed to GitHub Pages by GitHub Actions on every push to `master`.

## Run locally

```bash
npm install
npm run dev -- --port 5180
```

Then open http://localhost:5180. `npm run build` writes the static site to `dist/`.

## Structure

```
index.html              Page shell, SEO meta and structured data
src/data.ts             All content: experience, apps, repos, toolkit
src/sections/           Hero, About, Experience, Work, OpenSource, Writing, Contact
src/components/         Shader background, motion helpers, nav, cursor, résumé viewer
public/                 Served as-is: résumé PDF and page images, images, CNAME,
                        robots.txt, sitemap.xml, Kharcha app pages (apps/kharcha/)
```

## Updating the résumé

Replace `public/assets/docs/MyResume.pdf`, then regenerate the page images in
`public/assets/docs/resume/` (`page-1.webp`, `page-2.webp`) so the on-site viewer matches.
