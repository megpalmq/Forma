# Forma — Where your creative projects take shape

Forma is a beautiful, cross-platform desktop application for creative students, designers, and developers to organize projects, collect assets, track progress, and create portfolio case studies. Built with React, TypeScript, Electron, and Vite, Forma provides a visually inspiring workspace with glassmorphism UI, smooth animations, and robust local data persistence.

![Forma App](https://img.shields.io/badge/Built%20with-React%20%2B%20Electron-blueviolet)
![Platform](https://img.shields.io/badge/Desktop-Electron%20%2B%20Vite-blue)

---

## 🏆 What is Forma?

Forma is a desktop app that helps creative students, designers, and developers organize their projects and prepare portfolio case studies. It solves the problem of scattered work across Figma, Google Drive, and folders by providing a single, beautiful workspace for all your creative work.

---

## ✨ Features

### 🎯 Core Functionality

#### Dashboard

- Project overview with grid layout
- Create new projects with modal form
- Project cards showing title, category, status badge (Idea, In Progress, Completed), color-coded indicators
- Empty state with helpful message
- Smooth entry animations (Framer Motion)
- Sample projects loaded on first visit

#### Project Details Page

- Description — Project summary field
- Notes — Freeform brainstorming space
- Checklist — Task tracking (add/remove, check off tasks)
- Links & Assets — Reference management (add/remove links, "Open ↗" button, supports Figma, Drive, web links)
- Case Study Builder — Four structured fields: Overview, Problem, Process, Outcome; toggle between Edit and Preview modes

#### Data Persistence

- localStorage implementation
- Auto-save on changes
- Data persists across app restarts
- No cloud dependency

#### UI/UX Design

- Glassmorphism aesthetic (frosted glass cards, backdrop blur, semi-transparent layers)
- Gradient backgrounds (radial gradients, animated floating blobs)
- Smooth animations (page transitions, card hover, form slide-ins, staggered grid)
- Neomorphic buttons, custom styled inputs, save notifications

#### Navigation

- React Router for page navigation
- Dashboard ↔ Project Details flow
- Back button to return to dashboard
- Project linking from cards

#### Accessibility & Polish

- Custom checkbox styling
- Clickable external links
- Smooth scrollbar styling
- Responsive card grid
- Icons/emojis for visual hierarchy
- Status color differentiation
- Hover states on all interactive elements

---

## 📦 Technical Implementation

**Stack:**

- React 19.2.0
- TypeScript 5.9.3
- Framer Motion (animations)
- React Router DOM 7.9.6
- Vite 7.2.4 (build tool)
- Electron.js (desktop wrapper)

**Architecture:**

```
src/
├── components/
│   ├── ProjectCards.tsx      # Reusable project card
│   └── ProjectForm.tsx      # Modal form for new projects
├── context/
│   └── ProjectContext.tsx   # Global state + localStorage
├── pages/
│   ├── Dashboard.tsx        # Main project list
│   └── ProjectDetails.tsx   # Project editor
├── app.tsx                  # Router setup
└── main.tsx                 # React entry point
```

**State Management:**

- Context API for global project state
- Local state for form inputs and UI toggles
- localStorage sync via useEffect

**Data Model:**

```typescript
interface Project {
  id: string;
  title: string;
  category?: string;
  createdAt: number;
  status: string;
  description?: string;
  notes?: string;
  checklist?: ChecklistItem[];
  links?: LinkItem[];
  caseStudy?: {
    overview?: string;
    problem?: string;
    process?: string;
    outcome?: string;
  };
}
```

---

## 🚀 Performance Optimizations

- Lazy loading with React Router
- Minimal re-renders with proper state management
- CSS backdrop-filter for hardware acceleration
- Debounced animations (via Framer Motion)
- Optimized bundle size with Vite

---

## 🎨 Design System

**Colors:**
Primary Purple: #8a77ff
Pink Accent: #f6c8ff
Text Dark: #3B3B58
Success Green: #caffbf
Warning Yellow: #ffd6a5
Error Red: #ffe3e3

Gradients:

- Title: linear-gradient(120deg, #a89cff, #f6c8ff)
- Card: linear-gradient(120deg, #8f84ff, #eca8ff)
- Button: linear-gradient(145deg, #ffffff, #f5f2ff)

**Typography:**

- Font: Inter (Google Fonts)
- Weights: 400, 500, 600, 700, 800
- Heading sizes: 1.4rem - 3.2rem
- Line height: 1.5-1.7 for readability

**Spacing:**

- Border radius: 12px - 22px
- Card padding: 24px - 32px
- Gap between elements: 12px - 20px

---

## 🎯 Demo-Ready Features

**Key Demo Moments:**

1. Visual Impact — Beautiful gradient background, smooth animations
2. Ease of Use — Create project in 10 seconds
3. Organization — All project info in one place (notes, tasks, links)
4. Portfolio Value — Case study builder with preview mode
5. Data Persistence — Refresh page, data remains

**Sample Data Included:**

- Portfolio Redesign (In Progress) — Full case study
- Mobile App UI Kit (Idea) — Starter template

---

## 📈 Possible Future Enhancements

**Phase 2 Features:**

- Image uploads for case studies
- Export to PDF/Markdown
- Project templates
- Tags/filters for projects
- Search functionality
- Drag-and-drop reordering

**Phase 3 Features:**

- Cloud backup (optional)
- Collaborative editing
- Version history
- AI writing assistance
- Analytics dashboard
- Mobile companion app

---

## 🛠️ Getting Started

### Prerequisites

- Node.js (v20.19+ or 22.12+)
- npm

### Installation

1. Clone or navigate to the project directory
   ```bash
   cd react
   ```
2. Install dependencies
   ```bash
   npm install
   ```
3. Run the React dev server (Terminal 1)
   ```cmd
   npm run dev
   ```
4. Run the Electron shell (Terminal 2)
   ```cmd
   npm run electron:dev
   ```

---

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

---

## 📝 License

Private project. Do not distribute.

## 👤 Author

Created as part of a creative project management system for students and designers.

## 🙏 Acknowledgments

- Design inspiration from modern creative tools
- Glassmorphism UI trend
- React and Electron communities

---

**Forma is production-ready for the demo and meets all MVP requirements! 🎉**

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
