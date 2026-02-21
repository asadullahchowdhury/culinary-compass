# Culinary Compass

An interactive recipe explorer and meal planner built with Next.js, React, Tailwind CSS, and Framer Motion.

## Features

- **Responsive layout** - Mobile-first design
- **Dark/light mode** - Toggle with system preference detection
- **Recipe explorer** - Browse 22+ recipes with search and filters
- **Recipe details** - Modal view and dedicated page
- **Favorites** - Save recipes to localStorage
- **Meal planner** - Weekly meal planning board
- **Shopping list** - Generate from favorites or all recipes
- **PWA support** - Install prompt for app-like experience

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- Framer Motion

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run Jest tests

## Project Structure

```
/app          - App Router pages
/components   - Reusable UI components
/data         - Mock recipe data
/hooks        - Custom React hooks
/lib          - Utilities and theme
/types        - TypeScript types
```

## Pages

- `/` - Home with hero, carousel, categories
- `/recipes` - Recipe listing with search and filters
- `/recipes/[id]` - Recipe detail page
- `/favorites` - Saved recipes
- `/meal-planner` - Weekly meal planning
- `/shopping-list` - Shopping list generator
