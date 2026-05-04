# Abdus Saboor Portfolio

Modern single-page software engineer portfolio built with React, Vite, and Tailwind CSS.

## File Structure

```text
.
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── .github
│   └── workflows
│       └── deploy.yml
└── src
    ├── App.jsx
    ├── data
    │   └── portfolio.js
    ├── main.jsx
    └── styles.css
```

## Setup

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually:

```text
http://127.0.0.1:5173/
```

## Production Build

```bash
npm run build
npm run preview
```

## GitHub Pages Deployment

This project is ready to deploy through GitHub Actions.

1. Create a GitHub repository for the portfolio.
2. Push this project to the `main` branch.
3. In GitHub, open `Settings` -> `Pages`.
4. Under `Build and deployment`, set `Source` to `GitHub Actions`.
5. Push to `main` again or run the `Deploy to GitHub Pages` workflow manually.

The Vite base path is configured automatically for both user pages repositories such as `merchant6.github.io` and project pages repositories such as `portfolio`.

Portfolio content is centralized in `src/data/portfolio.js`. Layout and reusable components live in `src/App.jsx`.
