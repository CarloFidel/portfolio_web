# Carlo Fidel Taboada — Film Score Portfolio

**Live:** https://portfolio-web-pi-swart.vercel.app

A website showcasing Carlo Fidel Taboada's music for film: original scores, orchestral sessions and audiovisual projects, with a contact form for new collaborations.

## Screenshots

These screenshots are from an earlier version with placeholder content; the live site looks different.

![Home page](docs/screenshots/home.jpg)

| Selected works | Project gallery |
| --- | --- |
| ![Selected works](docs/screenshots/selected-works.jpg) | ![Project gallery](docs/screenshots/gallery.jpg) |

| Project detail | Contact form |
| --- | --- |
| ![Project detail](docs/screenshots/project.jpg) | ![Contact form](docs/screenshots/contact.jpg) |

**Mobile**

<img src="docs/screenshots/mobile.jpg" alt="Home page on mobile" width="300">

## Features

- **Home page** with a hero and music player, selected works, the Bratislava orchestral session, biography, a scoring video and contact.
- **Hero player** with a track list and a line that moves with the music. On mobile and tablet only the play and list buttons show, over the photo.
- **Dossier** in PDF, downloaded from the menu.
- **SEO:** title, description, share image, structured data, `robots.txt`, sitemap and one HTML file per page.
- **Project gallery** (`/works`) and a **detail page for each project** (`/works/:projectId`), with a dedicated desktop layout.
- **Three languages:** English, Spanish and Catalan. The site uses the saved language or the browser's, and falls back to English.
- **Dark theme.** A light theme exists in the code but its switch is hidden.
- **Contact form** for feature films, short films, documentaries and video games, delivered by email through Brevo.

## Tech stack

React 19 (with React Compiler), TypeScript, Vite, Tailwind CSS, React Router, Motion, Embla Carousel, React Hook Form, Zod, TanStack Query, Axios and Brevo. Linting with Oxlint.

## Getting started

You need Node.js `^20.19.0` or `>=22.12.0`.

```bash
npm install
```

```bash
npm run dev
```

### Environment variables

They are only needed to send the contact form. Create a `.env` file from [`.env.template`](.env.template), remove the `#` characters and fill in the values:

| Variable | Purpose |
| --- | --- |
| `BREVO_API_KEY` | Brevo API key |
| `BREVO_SENDER_EMAIL` | Sender address verified in Brevo |
| `CONTACT_EMAIL` | Address that receives the messages |

Do not commit the `.env` file.

Locally, [`vite/contactFormPlugin.ts`](vite/contactFormPlugin.ts) serves `/api/contact` with the same handler used in production. With the variables filled in, test submissions send real emails.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Type-checks and builds into `dist/` |
| `npm run preview` | Serves the production build |
| `npm run lint` | Lints the code with Oxlint |

## Project structure

```
api/          Contact function (Vercel)
public/       Favicons, share image, robots.txt, audio and dossier.pdf
src/
  assets/     Photos, images and videos
  components/ Components (common, home, ui, works)
  config/     Animations and languages
  constants/  Projects, paths, navigation and media
  contexts/   Language and theme
  locales/    Copy in en, es and ca
  pages/      Home, gallery and project detail
  schema/     Form validation
  service/    Contact API client
vite/         Local contact endpoint and SEO page generator
```

## Updating the content

### Adding a score

1. Add the project to `PROJECT` in [`src/constants/data.constants.ts`](src/constants/data.constants.ts), following the [`Poster`](src/types/poster.interface.ts) type. The `id` is used in the project's URL.
2. Add its copy (`description`, `detail` and `alt`) under `projects.<id>` in `en.json`, `es.json` and `ca.json`.
3. To show it in the selected works, add `featured: true` to the project.

The build takes each project page's search title and description from `en.json` (`alt` without the word "poster", and `detail`), and lists the page in the sitemap.

Titles, years and directors follow the film posters.

### Editing copy

Interface text, the biography and video captions live in [`src/locales/`](src/locales/). Keep the same keys in all three languages.

### Changing images and videos

Put the files in `src/assets/` and register them in [`src/constants/assets.constants.ts`](src/constants/assets.constants.ts).

### Dossier

The menu downloads [`public/dossier.pdf`](public/dossier.pdf); replace that file to update it. Page 6 links to `/#orchestra`, the orchestral video on the home page. [`dossier/`](dossier/) holds a copy that the site does not use.

## SEO and domain

[`vite/seoPlugin.ts`](vite/seoPlugin.ts) writes the per-page HTML and `sitemap.xml` at build time. The public address is written out in `index.html`, `public/robots.txt`, `vite/seoPlugin.ts` and the dossier links: change all of them when moving to another domain.

## Deployment

Every push to `main` deploys to both hosts.

| Host | Notes |
| --- | --- |
| Vercel | Main site. [`api/contact.ts`](api/contact.ts) runs as a serverless function; set the three environment variables in the project settings. [`vercel.json`](vercel.json) sends unknown routes to `index.html`. |
| Cloudflare Workers | Builds from the same repository. **The contact form does not work there:** `api/contact.ts` is a Vercel function. |

Cloudflare rejects any file over 25 MiB, so keep videos and audio below that.

## Known issues

- The "Songs" menu link points to `/songs`, which has no page yet.
- The social icons in the footer have no links.
