# Carlo Fidel Taboada — Film Score Portfolio

A website showcasing Carlo Fidel Taboada's music for film: original scores, orchestral sessions and audiovisual projects, with a contact form for new collaborations.

## Screenshots

The projects shown use placeholder content.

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

- **Home page** with an introduction, score and orchestral session videos, selected works, biography and contact.
- **Project gallery** (`/works`) and a **detail page for each project** (`/works/:projectId`), with a dedicated desktop layout.
- **Three languages:** English, Spanish and Catalan. The site uses the saved language or the browser's, and falls back to English.
- **Light and dark themes** (dark by default).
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
public/       Icons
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
vite/         Contact endpoint for local development
```

## Updating the content

### Adding a score

1. Add the project to `POSTER_ENTRIES` in [`src/constants/data.constants.ts`](src/constants/data.constants.ts), following the [`Poster`](src/types/poster.interface.ts) type. The `id` is used in the project's URL.
2. Add its copy (`description`, `detail` and `alt`) under `projects.<id>` in `en.json`, `es.json` and `ca.json`.
3. If it should appear in the selected works, also check `SELECTED_WORKS` in the same data file.

### Editing copy

Interface text, the biography and video captions live in [`src/locales/`](src/locales/). Keep the same keys in all three languages.

### Changing images and videos

Put the files in `src/assets/` and register them in [`src/constants/assets.constants.ts`](src/constants/assets.constants.ts).

## Deployment

The project is set up for Vercel: the site is built with `npm run build` and [`api/contact.ts`](api/contact.ts) runs as a serverless function. Set the three environment variables in the Vercel project settings.
