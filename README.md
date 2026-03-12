# Atal Kaamdhenu Gauseva Sansthan Website

A React + Vite website for the organization, with multilingual content and form submissions via Pageclip.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## GitHub Pages deployment

This project is configured for GitHub Pages:

- Uses `HashRouter` so deep links work on static hosting.
- Uses Vite `base: "./"` so built assets resolve correctly on project pages.
- Includes a GitHub Actions workflow to automatically deploy `dist/` to GitHub Pages on push to `main`.

### One-time GitHub settings

1. Push this repository to GitHub.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Ensure the default branch is `main` (or update the workflow branch name if needed).

After that, every push to `main` deploys automatically.

## Pageclip forms

The Contact and Volunteer forms submit to Pageclip using the provided API key.
