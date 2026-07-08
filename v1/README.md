# Personal Rummy Tracker

A static Vite + React app for tracking two-player Indian Rummy games between Elsa and Sarath. It persists current game state, completed games, settings, notes, and theme preferences in browser `localStorage`.

## Features

- Live cumulative score tracking
- Automatic dealer rotation with manual override
- Automatic game completion and history saving
- Detailed completed game views
- Statistics dashboard
- Searchable and filterable history
- Light and dark themes
- Undo button and `Ctrl+Z` shortcut
- JSON backup import/export
- CSV history export
- Static GitHub Pages friendly build

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The production files will be written to `dist/`.

## GitHub Pages

The app uses `base: './'` in `vite.config.js`, so the generated files work when hosted from a GitHub Pages subpath.

To deploy with the included script:

```bash
npm run deploy
```

Update the `homepage` value in `package.json` before deploying.

## Data Model

Storage is isolated behind `src/data/rummyRepository.js`, so replacing `localStorage` with Firebase or Supabase later can be done by implementing the same repository methods.
