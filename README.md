# Worklog

A minimal, keyboard-first work log app. Type what you did, hit Enter, it's logged with the time.

## Features

- **Fast entry** — one always-focused input, Enter to log, no forms
- **Tag support** — type `#tag` inline; tags render as chips and are filterable
- **Day grouping** — entries grouped by day (Today / Yesterday / date), newest first
- **Inline editing** — click any entry to edit, Escape to cancel
- **Hover to delete** — × button appears on hover
- **Standup copy** — one button copies last working day's entries as Slack-ready text
- **localStorage persistence** — survives page refreshes; corrupted data starts fresh instead of crashing
- **Keyboard shortcuts** — `Ctrl+K` / `Cmd+K` refocuses the input from anywhere

## Stack

- React 18 + Vite
- Zero dependencies beyond React
- localStorage only — no backend

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Keyboard shortcuts

| Key | Action |
|---|---|
| `Enter` | Save entry / save edit |
| `Escape` | Cancel editing |
| `Ctrl+K` / `Cmd+K` | Focus the input |
