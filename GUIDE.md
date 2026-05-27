# GUIDE — Build the MiniShop Shopping Cart (step-by-step)

This guide walks through creating the project from scratch, installing packages, configuring Vite and Vitest, implementing the app structure, and deploying it.

Prerequisites

- Node.js 18+ and npm
- Basic familiarity with React

1) Create the project (two options)

Option A — recommended (create-vite starter):

```bash
npx create-vite@latest mini-shop --template react
cd mini-shop
npm install
```

Option B — manual (what I used to precisely control files):

```bash
mkdir mini-shop && cd mini-shop
npm init -y
npm install react react-dom react-router-dom prop-types
npm install -D vite @vitejs/plugin-react vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event @testing-library/dom
```

2) Add dev scripts to `package.json`

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "test": "vitest"
}
```

3) Vite config

Create `vite.config.js` and enable the React plugin and Vitest settings:

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/tests/setupTests.js'
  }
})
```

4) App structure (folders and key files)

- `index.html` — root HTML
- `src/main.jsx` — render App, wrap Router and CartProvider
- `src/App.jsx` — routes and layout
- `src/context/CartContext.jsx` — Context + reducer for cart actions (ADD_ITEM, UPDATE_QTY, REMOVE, CLEAR)
- `src/api/fetchProducts.js` — helper to fetch from FakeStore
- `src/components/ProductCard.jsx` — product UI with quantity controls and Add button
- `src/components/Navbar.jsx` — navigation and cart item count badge
- `src/pages/Shop.jsx`, `src/pages/Cart.jsx`, `src/pages/Home.jsx`
- `src/index.css` — global styling

Implement Cart reducer pattern

Use `useReducer` to keep cart logic testable and centralized. Example actions:

- `ADD_ITEM`: add or increase qty
- `UPDATE_QTY`: set qty or remove when <= 0
- `REMOVE`: remove item
- `CLEAR`: empty cart

5) Fetching products

Use the FakeStore API: `https://fakestoreapi.com/products`. Handle loading and error states in `Shop.jsx` and map products to `ProductCard`.

6) Accessibility & UI polish

- Use `aria-label` on +/- buttons for screen readers
- Use semantic queries in tests (`getByRole('link', { name: /Cart/ })`) to avoid ambiguous matches
- Style buttons and inputs so controls are visible and usable

7) Testing with Vitest + React Testing Library

- Install packages (if not already):

```bash
npm install -D vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

- Create `src/tests/setupTests.js` and add:

```js
import '@testing-library/jest-dom/vitest'
```

- Configure `vite.config.js` (see above) so Vitest loads the setup file.
- Example test (`src/tests/App.test.jsx`) should:
  - Mock `fetch` via `vi.fn()`
  - Render the app inside `CartProvider` and `MemoryRouter`
  - Use `waitFor` to wait for product text, click Add, then navigate to the cart link via `getByRole('link', { name: /Cart/ })`

8) Common gotchas and root-cause notes (what I ran into)

- Missing `jsdom` or `@testing-library/user-event` causes immediate test failures — install them as devDeps.
- `@testing-library/jest-dom` must register matchers on Vitest's `expect`. Use the dedicated `vitest` entry (`@testing-library/jest-dom/vitest`) or call `expect.extend(...)` in a setup file.
- When selecting elements in tests prefer role-based queries (`getByRole`) over fuzzy `getByText` when multiple matches are possible.

9) Deployment notes

- Netlify: add `public/_redirects` with:

```
/* /index.html 200
```

- Vercel: add `vercel.json` with rewrite to `/index.html`.

10) Final commands

```bash
# dev
npm run dev

# tests
npm test -- --run

# build for production
npm run build

# preview production build
npm run preview
```

