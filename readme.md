# Hyewon Lee — Portfolio Website

React + Vite portfolio site styled from the ValidateU mood board.

## Dev

```bash
npm install
npm run dev        # http://localhost:5173
```

## Deploy to GitHub Pages

1. Create a GitHub repo (e.g. `hyewon-website`)
2. In `vite.config.js`, set `base: '/hyewon-website/'` (match your repo name)
3. Push this folder to the repo
4. Run:

```bash
npm run deploy
```

This runs `vite build` then pushes `dist/` to the `gh-pages` branch.
GitHub Pages will serve from that branch automatically.

## Colors (mood board)

| Token   | Hex       |
|---------|-----------|
| Navy    | `#284b63` |
| Teal    | `#3c6e71` |
| Dark    | `#353535` |
| Gray    | `#d9d9d9` |
| White   | `#ffffff` |
