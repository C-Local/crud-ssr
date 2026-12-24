# Next.js CRUD App

A task manager that demonstrates the four CRUD operations (create, read, update, and delete) with Next.js, React, and a small built-in API. The task list is rendered on the server.

This project was completed as guided coursework in Front End Now (FEN), taught by Harry Ashton. The project concept and direction came from the course. This repository is a record of the fundamentals I practiced, not an original product design.

## Overview

- **Task list:** shows every task, with buttons to edit or delete each one
- **Create page:** adds a new task
- **Edit page:** loads an existing task and updates its title
- **API:** handles all reading and writing of tasks

Tasks are stored in the server's memory, not a database, so **they are lost when the server restarts**. This keeps the focus on routing, rendering, and API requests.

## Built with

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- JavaScript
- CSS Modules

## Project structure

```
nextjs-crud-ssr/
├── app/
│   ├── api/
│   │   └── tasks/
│   │       ├── [id]/
│   │       │   └── route.js          # Get, update, or delete one task
│   │       ├── data.js               # Shared task storage
│   │       └── route.js              # List or create tasks
│   ├── components/
│   │   └── TaskList.jsx              # Task list with edit and delete buttons
│   ├── create/
│   │   ├── create.module.css
│   │   └── page.jsx                  # Create page
│   ├── edit/
│   │   └── [id]/
│   │       └── page.jsx              # Edit page
│   ├── globals.css                   # Site-wide styles
│   ├── layout.jsx                    # Shared layout and navigation
│   ├── page.jsx                      # Home page
│   └── page.module.css               # Home page and task list styles
├── .gitignore
├── AGENTS.md                         # Next.js instructions for AI coding tools
└── package.json
```

## Getting started

You need [Node.js](https://nodejs.org/) 20.9 or later.

1. Clone or download this repository.
2. Install the dependencies:

   ```
   npm install
   ```

3. Start the development server:

   ```
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in a web browser.

### Environment variable

The home page requests tasks from `http://localhost:3000` by default. If the app runs at another address, set `NEXT_PUBLIC_API_URL` to that address in a `.env.local` file or in the hosting provider's settings:

```
NEXT_PUBLIC_API_URL=https://your-site.example
```

## How it works

### Routing

Next.js creates routes from the folder structure. A `page.jsx` file becomes a page, and a `route.js` file becomes an API endpoint. A folder in square brackets, such as `[id]`, matches any value, so one edit page works for every task.

### API

| Method   | Endpoint          | Action         |
| -------- | ----------------- | -------------- |
| `GET`    | `/api/tasks`      | List all tasks |
| `POST`   | `/api/tasks`      | Create a task  |
| `GET`    | `/api/tasks/[id]` | Get one task   |
| `PUT`    | `/api/tasks/[id]` | Update a task  |
| `DELETE` | `/api/tasks/[id]` | Delete a task  |

Both route files use the same array from `data.js`, so a task created through one endpoint can be found by the others.

### Server and client components

- **Server:** The home page requests the tasks before the page is sent, so the list is already in the HTML when it reaches the browser. The request uses `cache: "no-store"` to get current data each time.
- **Client:** The task list, create page, and edit page start with `"use client"` because they respond to clicks and typing. The home page passes its tasks to the task list as a prop, and the list manages changes from there.

## What I practiced

- Building pages and API endpoints with the Next.js App Router
- Performing CRUD operations with `fetch` and HTTP methods
- Choosing between server and client components
- Managing form input and lists with `useState`
- Loading data in a client component with `useEffect`
- Using dynamic routes to work with individual tasks

## Possible improvements

- Store tasks in a database so they are saved permanently
- Validate task titles in the API as well as in the forms
- Show error messages on the page instead of in alerts and the console
- Add visible labels to the form fields
- Remove unused starter styles from `page.module.css`
