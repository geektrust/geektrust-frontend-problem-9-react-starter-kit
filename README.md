# Geektrust Frontend Problem 9 — React Starter Kit

A React + TypeScript + Vite starter project based on the supplied employee request data.

## Features included
- Typed `Request` interface and sample request data
- Summary cards for total, approved, pending, and approved amount
- Search by employee name or request ID
- Filter requests by status
- Responsive requests table with status labels
- Empty state when no records match

## Requirements
- Node.js 18+ (recommended)

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  data/
    requests.ts
  App.tsx
  main.tsx
  styles.css
  types.ts
```

The sample data is in `src/data/requests.ts`. Update that file to change the initial requests.
