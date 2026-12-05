# Akash Boragannavar — Portfolio

Personal portfolio website built with [Astro](https://astro.build) 4 + Tailwind CSS 3.

Live at: https://akash78-rgb.github.io/portfolio-ak/

## Run locally

Prerequisites: Node.js 18.17+ and pnpm.

```sh
pnpm install
pnpm dev
```

Open http://localhost:4321 (or the port Astro prints).

## Editing content

All site content lives in [`src/data.json`](src/data.json) — name, bio, skills, projects, and contact/social links. Project screenshots go in `src/assets/projects/` and the hero photo is `src/assets/me.png`.

## Contact form

The contact form uses [Web3Forms](https://web3forms.com). Get a free access key (messages are sent to bakash0781@gmail.com), then:

1. Copy `.env.example` to `.env` and set `PUBLIC_WEB3_FORMS` locally, and
2. Add `PUBLIC_WEB3_FORMS` as a GitHub repository secret (Settings → Secrets and variables → Actions) so the deployed site works.

## Deploy

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site and deploys it to GitHub Pages.

Note: `astro.config.mjs` still has placeholder values — update them before deploying:

```js
site: 'https://akash78-rgb.github.io',
base: '/portfolio-ak',
```
