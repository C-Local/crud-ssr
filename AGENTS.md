## Project

Task manager built with Next.js 16 (App Router), React 19, and JavaScript.
Guided coursework, so keep solutions simple.

## Commands

- Install: `npm install`
- Develop: `npm run dev`
- Build: `npm run build`

## Conventions

- Use JavaScript, not TypeScript.
- Use CSS Modules for component styles and `globals.css` for site-wide styles.
- Add `"use client"` only to files that need state, effects, or event handlers.
- Await `params` in route handlers before reading `id`.

## Boundaries

- Keep tasks in `app/api/tasks/data.js`. Do not create a second array.
- Do not add dependencies without asking.

## Before finishing

- Run `npm run build` and fix any errors.
- Test creating, editing, and deleting a task.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
