# README — Setup Instructions

**Getting started!!!**

This section provides clear commands to help you install dependencies, configure the environment, and run the blog application locally. Built with React + TypeScript + Vite, styled with Tailwind CSS, animated with Framer Motion for smooth developer experience, and  React Router.

---

## 1. Prerequisites

1. Node.js (recommended LTS).

   * Recommended versions: **Node 18.x or 20.x**.
   * Check with:

     ```bash
     node -v
     npm -v
     ```
2. A package manager: **npm** (comes with Node) or **pnpm** / **yarn**. Commands below use `npm`; replace with `pnpm`/`yarn` if you prefer.
3. Git (to clone the repo):

   ```bash
   git --version
   ```

---

## 2. Clone the repository

```bash
git clone https://github.com/<your-username>/<repo-name>.git
cd <repo-name>
```

Replace `<your-username>` and `<repo-name>` with the repository location.

---

## 3. Install dependencies

Using npm:

```bash
npm install
```

Or with pnpm:

```bash
pnpm install
```

Or yarn:

```bash
yarn
```

> This installs React, Vite, TypeScript, Tailwind CSS, React Router, Framer Motion and other dev dependencies.

---

Got it 👍 — here’s a **more concise and polished version** of that same section, keeping all the key info but in fewer lines:

---

## 4. Environment Variables (Optional)

The app fetches data through the service file:
`src/services/api.ts`

To make the API base URL configurable, create a `.env` file in your project root:

```bash
# .env
VITE_API_BASE=https://jsonplaceholder.typicode.com
VITE_PORT=5173
```

In `api.ts`, the base URL is read like this:

```ts
const BASE_URL = import.meta.env.VITE_API_BASE || "https://jsonplaceholder.typicode.com";
```

> **Notes:**
>
> * Env vars must start with `VITE_` to be used in Vite.
> * The app defaults to JSONPlaceholder if `.env` is missing.
> * Change `VITE_PORT` or run `npm run dev -- --port=3000` if the default port is busy.

---



## 5. Development server

Start the dev server (hot module replacement enabled):

```bash
npm run dev
```

Typical output:

```
  VITE v4.x.x  ready in 300 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

Open the `Local` URL in your browser to view the app.

---

## 6. Common npm scripts (example `package.json` snippet)

Add these scripts in your `package.json` if not already present:

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview --port 4173",
  "type-check": "tsc --noEmit",
  "lint": "eslint \"src/**/*.{ts,tsx,js,jsx}\" --fix",
  "format": "prettier --write \"src/**/*.{ts,tsx,js,jsx,json,css,md}\""
}
```

* `npm run dev` — run locally in development.
* `npm run build` — create production build in `dist/`.
* `npm run preview` — preview the built production bundle locally.
* `npm run type-check` — run TypeScript type checks.
* `npm run lint` / `npm run format` — code quality and formatting.

---

## 7. Build and preview production bundle

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Preview typically serves `dist/` on a port such as `4173`. Use that to verify the production build before deploying.

---

## 8. Tailwind CSS notes

The project should already include Tailwind and PostCSS config files:

* `tailwind.config.cjs` (or `.js`)
* `postcss.config.cjs` (or `.js`)
* Tailwind imported in `src/index.css` (or similar) with:

  ```css
  @tailwind base;
  @tailwind components;
  @tailwind utilities;
  ```

No extra build step is required beyond `npm run dev` or `npm run build` — Vite handles it.

---

## 9. Running type checks, linting and formatting

Type check:

```bash
npm run type-check
```

Lint (fix issues automatically where possible):

```bash
npm run lint
```

Format code (Prettier):

```bash
npm run format
```

Add Husky/pre-commit hooks if you want lint/format to run automatically before commits.

---

## 10. Tests (optional)

If tests are included (e.g. Vitest / Jest), run:

```bash
npm run test
```

If you don’t have tests yet, consider adding unit tests for components and integration tests for API calls.

---

## 11. Troubleshooting

* **Port already in use**: change `VITE_PORT` in `.env` or start with `npm run dev -- --port 3000`.
* **CORS / network errors fetching JSONPlaceholder**: JSONPlaceholder is public and usually works. If you see network errors, check your internet connection or any proxy/VPN that may block requests.
* **Typescript errors after install**: run `npm run type-check` to see errors. Sometimes `node_modules` needs reinstall: `rm -rf node_modules package-lock.json && npm install`.
* **Tailwind styles not applying**: ensure `index.css` imports Tailwind directives and `tailwind.config` content paths include `./index.html` and `./src/**/*.{ts,tsx}`.

---

## 12. Deployment (quick notes)

The built `dist/` folder can be deployed to any static host (Netlify, Vercel, GitHub Pages, Surge, etc.). Example (Vercel):

1. Connect repo to Vercel.
2. Build command: `npm run build`
3. Output directory: `dist`
4. (Optional) Set environment variables in the deployment settings (`VITE_API_BASE` if used).

---

## 13. Features this repo implements (for clarity)

* Fetch posts from `https://jsonplaceholder.typicode.com/posts`.
* Homepage shows posts with title, 50–80 char excerpt and `Read More` button.
* Post details page shows full title, body and author name (fetched from `/users/{userId}`).
* Search input to filter posts by title.
* React Router for navigation.
* Tailwind CSS for responsive UI and high-quality gradient backgrounds.
* Framer Motion animations for posts and overall project animations.
* Loading and error states for data fetching.
* TypeScript for type safety.

---

## 14. Helpful commands summary

```bash
# install
npm install

# dev server
npm run dev

# build production
npm run build

# preview production build
npm run preview

# type check
npm run type-check

# lint & format
npm run lint
npm run format



