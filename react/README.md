# Forma — Where your creative projects take shape

A beautiful, cross-platform desktop application for creative students, designers, and developers to organize projects, collect assets, track progress, and create portfolio case studies.

![Forma App](https://img.shields.io/badge/Built%20with-React%20%2B%20Electron-blueviolet)
![Platform](https://img.shields.io/badge/Desktop-Electron%20%2B%20Vite-blue)

## ✨ Features

### 🎨 **Dashboard**

- Clean, aesthetic interface with glassmorphism design
- Create, view, and manage all your creative projects
- Status badges (Idea, In Progress, Completed)
- Smooth animations powered by Framer Motion

### 📋 **Project Details**

- **Description**: Quick overview of your project
- **Notes**: Freeform space for brainstorming and ideas
- **Checklist**: Track tasks and milestones
- **Links**: Store references to assets, Figma files, Drive folders, etc.

### 📝 **Case Study Builder**

- Structured fields for portfolio case studies:
  - **Overview**: Project summary
  - **Problem**: Challenge you addressed
  - **Process**: Your creative approach
  - **Outcome**: Results and impact
- **Preview Mode**: Beautiful read-only view for presenting your case study

### 🗂️ **Folders & Drag-and-Drop**

- Create folders and organize projects
- Drag projects into/out of folders using `@hello-pangea/dnd`

### 📎 **Files & Attachments**

- Attach local files or URLs to a project
- Quick view/delete actions

### 📅 **Interactive Calendar**

- Mini calendar shows dates with due projects (dots)
- Click a date to see projects due that day

## 🚀 Getting Started

### Prerequisites

- Node.js (v20.x or higher)
- npm

### Installation

1. **Clone or navigate to the project directory**

   ```bash
   cd react
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the React dev server** (Terminal 1)

   ```cmd
   npm run dev
   ```

4. **Run the Electron shell** (Terminal 2)

   ```cmd
   npm run electron:dev
   ```

## 🛠️ Tech Stack

- **React.js** - UI framework
- **TypeScript** - Type safety
- **Electron.js** - Desktop wrapper
- **Framer Motion** - Animations
- **@hello-pangea/dnd** - Drag-and-drop (React 19 compatible)
- **Vite** - Build tool
- **localStorage** - Data persistence

## 📂 Project Structure

```
react/
├── src/
│   ├── components/
│   │   ├── ProjectCards.tsx    # Project card component
│   │   └── ProjectForm.tsx     # New project form
│   ├── context/
│   │   └── ProjectContext.tsx  # Global state management
│   ├── pages/
│   │   ├── Dashboard.tsx       # Main dashboard view
│   │   └── ProjectDetails.tsx  # Project editor
│   ├── app.tsx                 # App router
│   ├── main.tsx                # React entry point
│   └── index.css               # Global styles
├── electron/
│   ├── main.cjs                # Electron main process
│   └── preload.js              # Preload scripts
├── index.html
└── package.json
```

## 🎯 Usage Guide

### Creating a Project

1. Click **"+ New Project"** on the Dashboard
2. Enter project title and category (optional)
3. Click **"Create"**

### Editing a Project

1. Click **"Open →"** on any project card
2. Fill in description, notes, checklist items, and links
3. Scroll to the **Case Study Builder** section
4. Click **"💾 Save"** to persist changes

### Preview Case Study

1. Open any project
2. Click **"👁️ Preview Case Study"**
3. View your case study in presentation mode
4. Click **"✏️ Edit Mode"** to return to editing

### Tips

- Drag projects into folders, or back to the ungrouped grid
- Set due dates to populate the calendar and calendar view
- Click the mini calendar's dotted dates to reveal due projects

## 🎨 Design Philosophy

Forma uses a soft, pastel color palette with glassmorphism effects to create a calming, inspiring workspace for creatives. The gradient background and floating animations add visual interest without distraction.

### Color Palette

- Primary Purple: `#8a77ff`
- Pink Accent: `#f6c8ff`
- Background: Radial gradients of lavender, pink, and blue tones

## 📦 Building for Production

### Web Build

```bash
npm run build
npm run preview
```

### Electron Build

```cmd
npm run electron:build
```

## 🔮 Future Enhancements (Out of Scope for MVP)

- ☁️ Cloud sync
- 👥 Team collaboration
- 📄 PDF export
- 📱 Mobile version
- 🤖 AI-powered suggestions

## 📝 License

Private project. Do not distribute.

## 👤 Author

Created as part of a creative project management system for students and designers.

## 🙏 Acknowledgments

- Design inspiration from modern creative tools
- Glassmorphism UI trend
- React and Electron communities

---

**Forma** - Focus on creating, not organizing. ✨
