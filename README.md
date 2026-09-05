# Pavel Hurdalek — Star Wars Portfolio

A bilingual personal portfolio inspired by the visual language of Star Wars. It presents Pavel Hurdalek's software expertise, technology stack, education, professional experience, qualifications, projects, and contact details.

## Features

- Czech and English localization
- Dark and light themes with matching imagery and colors
- Star Wars-inspired opening sequence and animated space background
- Responsive navigation for desktop and mobile
- Expertise cards and an interactive technology cloud
- Education and work-experience timelines
- Certifications, languages, social links, and contact information
- Optional Google Analytics 4 integration with cookie consent
- Deferred rendering of resource-intensive sections for a smoother initial load
- Respect for the operating system's reduced-motion preference

The Projects section is currently presented as an upcoming chapter; its localized data and supporting components are kept in the codebase for future publication.

## Technology stack

- React 18 and TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- i18next and react-i18next
- React Router
- react-icon-cloud
- react-vertical-timeline-component
- COBE
- React Icons

## Getting started

Requirements: a current Node.js LTS release and npm.

```bash
git clone https://github.com/huun121/StarWars-PersonalWebsite.git
cd StarWars-PersonalWebsite
npm install
npm run dev
```

Vite will print the local development URL, usually `http://localhost:5173`.

### Optional analytics configuration

The site works without analytics. To enable Google Analytics 4, create a local `.env` file based on `.env.example` and provide your measurement ID:

```env
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

Analytics is loaded only after the visitor grants consent.

## Available scripts

| Command           | Purpose                                  |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start the development server             |
| `npm run build`   | Type-check and create a production build |
| `npm run preview` | Preview the production build locally     |
| `npm run lint`    | Run ESLint                               |

## Project structure

```text
src/
├── assets/       Images, fonts, and documents
├── components/   Shared interface components
├── data/         Portfolio content and supporting data
├── i18n/         Czech and English translations
├── layouts/      Navigation and footer
├── sections/     Individual portfolio chapters
├── styles/       Global and theme styles
└── theme/        Theme state and color helpers
```

## Attribution and license

This project is based on the original [StarWars Portfolio](https://github.com/Ryo-samuraiJP/StarWars-Portfolio) by Ryoichi (Rio) Homma and has since been substantially customized for Pavel Hurdalek.

The project is distributed under the MIT License. The original copyright notice is retained in [LICENSE.md](./LICENSE.md).

## Credit

Based on the original work by Ryo-samuraiJP. Used as the foundation for this website.
