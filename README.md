# Srikar Bakka · Personal Portfolio

I’m a Principal Product Manager at ServiceNow. I ship autonomous agents into enterprise production, and prove they’re ready.

This portfolio covers my work in enterprise AI, from agent onboarding and evaluations to product strategy and adoption. It also traces my path from software engineering to product management and links to side projects, including Bull & Bear Agent, an AI-powered tool for exploring competing perspectives on investment ideas.

[Visit the live portfolio](https://srikarbakka1.github.io/) · [Explore my experience](https://srikarbakka1.github.io/#experience) · [Try Bull & Bear Agent](https://bull-bear-agent-sbakka1.vercel.app/)

## Run locally

Use Node.js 24, the version used by the deployment workflow.

```sh
npm ci
npm run dev
```

Run `npm run build` to generate the static site in `dist/`, then `npm run preview` to check that build locally.

## Update the site

- [Homepage headline, skills, and links](src/content/home.ts)
- [About copy](src/content/about.md)
- [Experience entries](src/content/experience.ts)
- [Site styles](src/styles/site.css)

The site is built with Astro. GitHub Actions builds and publishes it to GitHub Pages on pushes to `main`. [Deployment workflow](.github/workflows/deploy.yml)
