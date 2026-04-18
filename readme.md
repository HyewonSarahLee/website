# Hyewon Lee Portfolio Website

React + Vite portfolio site styled from the ValidateU mood board.

## Dev

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## GitHub Pages

This project is set up to work on GitHub Pages:

- React Router uses `HashRouter`, so refreshes do not 404 on static hosting.
- Vite uses a relative `base`, so built asset paths work from a repo subpath, a custom domain, or a `gh-pages` branch deploy.
- `.github/workflows/deploy.yml` will build and publish the site on pushes to `master` or `main`.

To deploy with GitHub Actions:

1. Push the repo to GitHub.
2. In `Settings -> Pages`, set the source to `GitHub Actions`.
3. Push to `master` or `main`, or run the workflow manually from the Actions tab.

If you prefer the `gh-pages` package instead, `npm run deploy` is still available.

## Slides

Put exported slide images in `public/slides/<folder>/` and reference them from `src/data/presentations.js` like this:

```js
{ type: 'image', src: 'slides/<folder>/slide-01.png' }
```

Root-relative paths like `'/slides/<folder>/slide-01.png'` are also normalized at runtime.

## Colors

| Token | Hex |
| --- | --- |
| Navy | `#284b63` |
| Teal | `#3c6e71` |
| Dark | `#353535` |
| Gray | `#d9d9d9` |
| White | `#ffffff` |
