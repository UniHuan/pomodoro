# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev              # Start Vite dev server (port 5173)
npm start                # Build Electron main and launch app
npm run build            # Build React app for production
npm run build:electron   # Compile electron/main.ts to dist-electron/
```

**Development workflow:** Run `npm run dev` in one terminal, then `npm start` in another.

To install Electron with Chinese mirror:
```bash
ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/ npm start
```

## Architecture

This is an Electron + React desktop application using Vite, TypeScript, and Tailwind CSS.

### Electron Main Process (`electron/main.ts`)
- Creates the main window (400x500px)
- Loads `http://localhost:5173` in dev, `../dist/index.html` in production
- Handles IPC for system notifications via `show-notification` event
- Uses ES modules (`package.json` has `"type": "module"`)

### Preload Script (`preload.js`)
- Exposes `window.electron.showNotification()` to renderer via contextBridge
- Keeps renderer process isolated (no direct nodeIntegration)

### React Renderer (`src/`)
- `App.tsx` - Root component with dark gradient background
- `components/Timer.tsx` - Core timer logic:
  - Two modes: work (25min) and break (5min)
  - Uses React state for timer, mode, and completed count
  - Circular progress via SVG stroke-dashoffset
  - IPC notification triggers when timer reaches zero

### Electron Build Config
- `main` entry points to compiled `dist-electron/main.js`
- Requires `--module esnext --target es2020` for TypeScript compilation (needed for `import.meta.url`)

## Key Constants
- `WORK_TIME = 25 * 60` (seconds)
- `BREAK_TIME = 5 * 60` (seconds)