# MiniShop — Shopping Cart

A compact React shopping-cart demo built to practice concepts from The Odin Project.

What I Learned
- React Router for SPA navigation
- Global state with React Context and `useReducer` (add/update/remove/clear actions)
- Fetching remote data and handling loading/error states
- Component composition and reusable UI (product card, navbar)
- Accessibility basics (`aria-label`, semantic queries)
- Testing with Vitest and React Testing Library
- Vite for fast development and builds

Features
- Shop page with product cards (fetched from FakeStore API)
- Quantity controls (input + increment/decrement)
- Add to Cart and Cart page with billing total
- Cart badge in navbar showing live item count
- Responsive styling and basic accessibility
- Unit/integration tests with mocked fetch

Tech Stack
- React 18, Vite, JavaScript (ES6+), CSS
- react-router-dom, prop-types
- Vitest, @testing-library/react, @testing-library/jest-dom, @testing-library/user-event

Usage
```
npm install
npm run dev       # start dev server
npm test -- --run # run tests
npm run build     # build for production
```

Test Results
Tests Passed locally

Project from The Odin Project

