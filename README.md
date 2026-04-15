# Book Atlas

Book Atlas is a responsive single-page React application built for a frontend internship assignment. It explores public book data from the Open Library API with a distinctive editorial-style interface, clear loading and error handling, and a modular component architecture.

## Why this project stands out

- Uses a clean component-driven structure instead of placing all logic in one file.
- Separates API access, stateful data fetching, and presentational UI into dedicated modules.
- Handles three essential API states well: loading, error, and empty results.
- Feels more designed than a default dashboard, with a bold hero, ambient background treatment, and responsive card layout.

## Tech stack

- React 18
- Vite
- Plain CSS with a custom design system
- Open Library Search API and Subjects API

## Project structure

```text
src/
  components/
    BookCard.jsx
    BookGrid.jsx
    EmptyState.jsx
    Header.jsx
    InsightPanel.jsx
    SearchBar.jsx
    StatusView.jsx
  hooks/
    useBookExplorer.js
  lib/
    api.js
  App.jsx
  index.css
  main.jsx
```

## Architecture decisions

### 1. API layer

`src/lib/api.js` centralizes all fetch logic and response mapping so UI components never deal with raw API payloads.

### 2. Custom hook for state management

`src/hooks/useBookExplorer.js` owns:

- loading state
- error state
- total result count
- subject mode vs search mode
- request cancellation with `AbortController`

This keeps `App.jsx` focused on composition and display logic.

### 3. UI composition

The UI is split into small, reusable parts:

- `Header` for branding and context
- `SearchBar` for user input
- `InsightPanel` for quick metrics
- `BookGrid` and `BookCard` for content rendering
- `StatusView` and `EmptyState` for resilient UX

## Features

- Search books from the Open Library API
- Browse curated subject shelves when the search input is empty
- Responsive layout for mobile, tablet, and desktop
- Clear handling for loading, error, and no-result scenarios
- Lazy-loaded cover images

## Getting started

```bash
npm install
npm run dev
```

For a production build:

```bash
npm run build
```

## API used

- Search endpoint: `https://openlibrary.org/search.json`
- Subjects endpoint: `https://openlibrary.org/subjects/{subject}.json`
- Covers endpoint: `https://covers.openlibrary.org`

## Submission checklist

- Deploy the app to Vercel, Netlify, or GitHub Pages
- Push the code to a public Git repository
- Record a 3-5 minute demo video showing:
  - search functionality
  - responsive behavior
  - loading state
  - error handling

## Suggested demo talking points

1. Explain the assignment goal and chosen API.
2. Show subject browsing with the search field cleared.
3. Search for a few terms to demonstrate real-time data refresh.
4. Resize the viewport to show responsiveness.
5. Briefly explain the modular architecture and custom hook.
