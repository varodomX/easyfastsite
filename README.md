# Easyfastsite Portfolio

A Thai-language developer portfolio built with Next.js, React, and Tailwind CSS. The visual direction takes inspiration from https://bon8.co.th/: white backgrounds, navy typography, blue–violet–pink accents, and generous spacing.

## Run locally

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For production, run `npm run build` followed by `npm start`.

## Customize

- `src/app/components/Portfolio.jsx`: profile copy, project data, skills, navigation, and contact form.
- `src/app/globals.css`: responsive layout, typography, colors, and component styles.
- `src/app/layout.js`: page title, description, and language.
- `public/images/projects/`: existing project preview images. Replace the starter projects and descriptions with your own verified work before publishing.

The project cards open a detail dialog. Categories filter the collection, and skill buttons switch the displayed toolkit. The mobile menu closes after navigation. Typography is self-hosted; Noto Sans Thai is distributed under the included `public/fonts/OFL.txt` license.

## Contact form

Copy `.env.example` to `.env.local` and configure:

- `RESEND_API_KEY`: your Resend API key.
- `FROM_EMAIL`: a sending address on a domain verified with Resend; contact messages are delivered to this address.

The sender's email is set as Reply-To. The server validates input and reports delivery or configuration errors to the form. No email is sent while these variables are missing.

## Validation

```sh
npm run lint
npm run build
```

MIT licensed. See `LICENSE`.
