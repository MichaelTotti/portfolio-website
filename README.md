# Michael Totti Portfolio

A full-width, editorial React portfolio for showcasing Michael Totti's creative projects.

## Features

- Portfolio landing page with reusable `Header`, `Hero`, `SearchBar`, `AddProjectForm`, `ProjectList`, `ProjectCard`, and `Footer` components in their own files under `src/components`.
- Live search across project titles, categories, descriptions, and tags.
- Add projects with a title, category, description, and optional image and project links.
- Project list and search state live in `App` and are passed to child components through props.
- Monotone, editorial design with a lilac accent and full-width layout.
- Responsive layout, keyboard focus styles, and reduced-motion support.

## Setup

Requires Node.js 20.19 or later.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production build:

```bash
npm run build
npm run preview
```

Project additions are kept in React state for the current page session. Update `src/projects.js` and the profile details in `src/components/Hero.jsx` and `src/components/Footer.jsx` to customize the portfolio.
