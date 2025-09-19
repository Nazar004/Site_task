## Setup
```bash
# npm
npm install
# pnpm
pnpm install
# yarn
yarn install
# bun
bun install
```
## Development Server
```bash
# npm
npm run dev
# pnpm
pnpm dev
# yarn
yarn dev
# bun
bun run dev
```
## CSS
npm i -D @nuxtjs/tailwindcss typescript vue-tsc @types/node
## Pinia
npm i pinia @pinia/nuxt
## Color Mode
npm i -D @nuxtjs/color-mode
## Features
Home — /
List of posts (data via /api/posts → proxy to https://dummyjson.com/posts).
Post card: title, short description, link to details (/posts/:id, the page may not work as intended).
+/- button to add/remove from favorites.
Show only favorites switch.
Tailwind layout (responsive grid).
Dashboard — /dashboard
DataTable component:
Search across all columns.
Sort by clicking on the header .
Pagination + page size selection (5/10/20).
Pure Composition API + TypeScript.
Global state
Pinia store favorites:
toggle(id), isFav(id), hydrate(), save().
Saving favorites to localStorage (survives reloading).