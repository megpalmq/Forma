# Forma — Demo Presentation Guide

## 🎯 Demo Flow (5-7 minutes)

### 1. **Introduction** (30 seconds)

> "Forma is a desktop app that helps creative students organize projects and prepare portfolio case studies. It solves the problem of scattered work across Figma, Google Drive, and folders."

**Show**: Dashboard with sample projects already loaded

---

### 2. **Dashboard Overview** (1 minute)

**Highlight**:

- Beautiful glassmorphism UI with gradient background
- Two sample projects visible:
  - "Portfolio Redesign" (In Progress)
  - "Mobile App UI Kit" (Idea)
- Status badges on each card
- Smooth animations when page loads

**Say**: "The dashboard gives you a quick overview of all your projects with status tracking."

---

### 3. **Create New Project** (1 minute)

**Actions**:

1. Click **"✨ New Project"**
2. Form slides in with animation
3. Enter:
   - Title: "Brand Identity System"
   - Category: "Graphic Design"
4. Click **"Create"**

**Show**: New project card appears with animation

**Say**: "Creating a project is fast — just a title and optional category."

---

### 4. **Project Details - Editing Features** (2 minutes)

**Actions**:

1. Open "Portfolio Redesign" project
2. Show the header with project title and description preview

**Walk through each section**:

**📖 Description**

- Already filled: "Redesigning my personal portfolio..."
- Show it's a quick summary field

**📓 Notes**

- Point out: "Focus on showcasing case studies\nUse Figma for prototyping..."
- Show multi-line support
- Say: "Great for brainstorming and keeping track of ideas"

**✅ Checklist**

- Check off "Design mockups"
- Show real-time checkbox interaction
- Say: "Track your progress with tasks"

**🔗 Links & Assets**

- Click "Open ↗" next to the Figma link
- Show it opens in browser
- Say: "Store all your references — Figma files, Drive folders, inspiration"

**Click "💾 Save"**

- Green notification appears: "✓ Project saved successfully!"
- Say: "Everything is saved locally — no cloud needed"

---

### 5. **Case Study Builder** (2 minutes)

**Scroll to Case Study Builder section**

**Show filled content**:

- Overview, Problem, Process, Outcome all populated

**Click "👁️ Preview Case Study"**

- View transforms into beautiful read-only layout
- Sections hide (Description, Notes, Checklist, Links)
- Only case study shows

**Say**:

> "This is the killer feature. Instead of writing case studies from scratch later, you build them while working. Then preview mode gives you a clean, portfolio-ready view."

**Click "✏️ Edit Mode"** to return

---

### 6. **Data Persistence Demo** (30 seconds)

**Actions**:

1. Click **"← Back"** to Dashboard
2. Point out changes are still there
3. Say: "If I close and reopen the app, everything persists using localStorage"

**Optional**: Refresh the page to show data persists

---

### 7. **Closing** (30 seconds)

**Summary**:

- ✅ Dashboard with project creation ✓
- ✅ Notes, checklists, and links ✓
- ✅ Case study builder with preview ✓
- ✅ Local data persistence ✓
- ✅ Beautiful, animated UI ✓

**Say**:

> "Forma reduces the friction between doing creative work and documenting it for your portfolio. Everything you need in one aesthetic workspace."

---

## 🎨 Key Talking Points

### Problem Solved

- Creatives scatter work across tools (Figma, Drive, folders, messages)
- Portfolio case studies are postponed and rushed
- No single place to track project progress

### Solution

- Lightweight desktop app (React + Electron)
- Beautiful, distraction-free UI
- Structure for case studies built-in
- Works offline, no login required

### Technical Highlights

- **React.js** for UI
- **TypeScript** for type safety
- **Framer Motion** for smooth animations
- **Electron.js** for desktop packaging
- **localStorage** for persistence
- **Glassmorphism** design trend

---

## 💡 Demo Tips

### Before Demo

1. **Clear localStorage** (if you want to show empty state):

   ```javascript
   localStorage.removeItem("forma_projects");
   ```

   Then refresh to see sample projects

2. **Make sure dev server is running**:
   ```bash
   npm run dev
   ```
   Or Electron app:
   ```bash
   npm run electron:dev
   ```

### During Demo

- **Speak confidently** about design choices
- **Show, don't just tell** — interact with the app
- **Highlight animations** — pause to let people see them
- **Emphasize the case study builder** — it's the unique value

### Backup Plan

- If app crashes: Have screenshots ready
- If animations lag: Mention it works better in production build
- If questions about features: Refer to proposal scope (no cloud, no mobile, etc.)

---

## 📸 Screenshot Checklist

Take these screenshots before demo:

1. ✅ Dashboard with multiple projects
2. ✅ Project form (create new project)
3. ✅ Project details page with all sections
4. ✅ Case study preview mode
5. ✅ Save notification

---

## ❓ Anticipated Questions & Answers

**Q: Can I export the case study?**  
A: Not in the MVP, but it's a planned feature. For now, you can copy-paste the preview text.

**Q: Does it sync across devices?**  
A: Not yet — MVP uses local storage. Cloud sync is in the roadmap.

**Q: Can I add images to case studies?**  
A: Currently, you can link to images. Direct uploads would be a future enhancement.

**Q: Why Electron instead of web-only?**  
A: Desktop apps feel more professional for creatives and work offline. Plus, easier packaging for Windows/Mac.

**Q: How big can projects get?**  
A: localStorage has ~5-10MB limit, but that's plenty for text data. Hundreds of projects should be fine.

**Q: Is this open source?**  
A: Yes, MIT license. Feel free to fork and customize!

---

## 🚀 Good luck with your demo!

Remember: **Confidence + Clear Narrative + Live Interaction = Great Demo** ✨
