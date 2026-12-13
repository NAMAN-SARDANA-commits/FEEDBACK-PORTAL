# Student Feedback System — React + Vite

## Run the project

1. Install Node.js (LTS) if it is not already installed.
2. Open this folder in VS Code.
3. Open the terminal in this folder and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (normally http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Migration note

The project now boots through React and Vite. The supplied page markup and stylesheet are retained so the original UI remains consistent. The existing application controller is invoked from a React `useEffect` after the page mounts, preserving the current authentication, localStorage, feedback, analytics, and export workflows.

This is a compatibility-first React migration: the original controller still uses DOM APIs. The next stage for a fully idiomatic React codebase is to move each screen (authentication, dashboard, feedback, history, analytics, settings, help) into separate React components and replace direct DOM updates with React state.
