# Vite + React Starter

A production-grade React starter powered by Vite.

## Prereqs
- Node.js 18+ and npm

## Run locally
```bash
npm install
npm run dev
```

## Build for production
```bash
npm run build
# output goes to dist/
npm run preview
```

## Deploy (3 easy options)

### 1) Netlify (recommended)
- Create a new site from Git, connect your repo.
- **Build command**: `npm run build`
- **Publish directory**: `dist`
- If you need to deploy without Git, run `npm run build` locally and drag the `dist/` folder to https://app.netlify.com/drop

### 2) Vercel
- Import the repo in Vercel.
- Framework Preset: **Vite**
- It auto-detects `npm run build` and `dist`.

### 3) GitHub Pages
- Add this to `vite.config.js` if deploying under a subpath (e.g., `https://user.github.io/repo`):
```js
export default defineConfig({
  base: '/repo/',
  plugins: [react()],
})
```
- Build and push `dist` to the `gh-pages` branch, or use the `peaceiris/actions-gh-pages` GitHub Action.
