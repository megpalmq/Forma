# Forma

Forma is a desktop React + Electron app for organizing creative projects. It features animated UI, folders with drag-and-drop, file attachments, and an interactive calendar for deadlines.

## Features

- Animated logo and polished glassmorphism UI
- Projects with status, progress, checklist, and due dates
- Folders with drag-and-drop using `@hello-pangea/dnd`
- File attachments per project (upload or URL)
- Interactive mini calendar showing dates with due projects
- Calendar view cards sorted by due date
- LocalStorage persistence

## Tech Stack

- React + TypeScript (Vite)
- Electron (desktop shell)
- Framer Motion (animations)
- @hello-pangea/dnd (drag-and-drop)

## Getting Started

### Prerequisites

- Node.js 18+

### Install

```cmd
cd react
npm install
```

### Run (React dev)

```cmd
npm run dev
```

### Run (Electron dev)

In a second terminal:

```cmd
npm run electron:dev
```

## Project Structure

- `react/src/pages/Dashboard.tsx`: Main dashboard with header, calendar, stats, folders, and projects.
- `react/src/pages/ProjectDetails.tsx`: Project detail view with checklist and attachments.
- `react/src/context/ProjectContext.tsx`: Global state for projects and folders.
- `react/src/components/ProjectForm.tsx`: Modal to create new projects.

## Tips

- Drag projects into folders or back to the ungrouped grid.
- Click dates in the mini calendar with dots to see due projects.
- Click a project card or list item to open details.

## License

Private project. Do not distribute.
