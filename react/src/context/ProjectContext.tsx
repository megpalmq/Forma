import { createContext, useState, useEffect, ReactNode } from "react";
export interface Folder {
  id: string;
  name: string;
  projectIds: string[];
  // ...existing code...
}
export interface ChecklistItem {
  id: string;
  text: string;
  done: boolean;
}

export interface LinkItem {
  id: string;
  url: string;
}

export interface FileItem {
  id: string;
  name: string;
  url: string;
  type?: string;
  size?: number;
}

export interface CaseStudy {
  overview?: string;
  problem?: string;
  process?: string;
  outcome?: string;
}

export interface Project {
  id: string;
  title: string;
  category?: string;
  createdAt: number;
  status: string;
  description?: string;
  notes?: string;
  checklist?: ChecklistItem[];
  links?: LinkItem[];
  files?: FileItem[];
  caseStudy?: CaseStudy;
  dueDate?: string;
  tags?: string[];
  comments?: Comment[];
  activityLog?: ActivityLogEntry[];
  skills?: string[];
  recurrence?: {
    type: "none" | "daily" | "weekly" | "monthly" | "custom";
    interval?: number; // For custom recurrence, in days
    endDate?: string; // Optional end date for recurrence
  };
}

export interface Comment {
  id: string;
  author: string;
  text: string;
  date: string;
}

export interface ActivityLogEntry {
  id: string;
  action: string;
  date: string;
  details?: string;
}

export interface ProjectContextType {
  projects: Project[];
  folders: Folder[];
  addProject: (project: Omit<Project, "id">) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  addFolder: (name: string) => void;
  moveProjectToFolder: (projectId: string, folderId: string) => void;
  removeProjectFromFolders: (projectId: string) => void;
  completeProject: (id: string) => void;
  setFolders: (folders: Folder[]) => void;
  deleteFolder: (id: string) => void;
}

export const ProjectContext = createContext<ProjectContextType | undefined>(
  undefined
);

export const ProjectProvider = ({ children }: { children: ReactNode }) => {
  const [projects, setProjects] = useState<Project[]>(() => {
    try {
      const stored = localStorage.getItem("forma_projects");
      if (stored) {
        return JSON.parse(stored);
      }
      // Sample data for first-time users
      return [
        {
          id: "1",
          title: "Portfolio Redesign",
          category: "Personal Project",
          createdAt: Date.now() - 7 * 24 * 60 * 60 * 1000,
          status: "In Progress",
          dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)
            .toISOString()
            .split("T")[0],
          tags: ["web design", "portfolio", "urgent"],
          description:
            "Redesigning my personal portfolio website with a modern, minimalist aesthetic",
          notes:
            "Focus on showcasing case studies\nUse Figma for prototyping\nImplement dark mode toggle",
          checklist: [
            { id: "c1", text: "Research inspiration", done: true },
            { id: "c2", text: "Create wireframes", done: true },
            { id: "c3", text: "Design mockups", done: false },
            { id: "c4", text: "Develop frontend", done: false },
          ],
          links: [
            { id: "l1", url: "https://figma.com/file/abc123" },
            { id: "l2", url: "https://dribbble.com/shots/portfolio" },
          ],
          caseStudy: {
            overview:
              "A complete redesign of my portfolio to better showcase my work and attract clients.",
            problem:
              "My old portfolio was outdated, hard to navigate, and didn't reflect my current skills.",
            process:
              "I started with user research, created wireframes in Figma, tested with peers, and iterated on feedback.",
            outcome:
              "Increased engagement by 40% and received 3 client inquiries in the first week.",
          },
        },
        {
          id: "2",
          title: "Mobile App UI Kit",
          category: "Design",
          createdAt: Date.now() - 3 * 24 * 60 * 60 * 1000,
          status: "Idea",
          dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
            .toISOString()
            .split("T")[0],
          tags: ["design", "ui kit"],
          description:
            "Creating a comprehensive UI kit for mobile apps with components and patterns",
          notes: "Include dark and light mode variants\nFocus on accessibility",
          checklist: [
            { id: "c5", text: "Define color palette", done: false },
            { id: "c6", text: "Design components", done: false },
          ],
          links: [{ id: "l3", url: "https://www.figma.com/" }],
        },
      ];
    } catch {
      return [];
    }
  });

  const [folders, setFolders] = useState<Folder[]>(() => {
    try {
      const stored = localStorage.getItem("forma_folders");
      if (stored) {
        return JSON.parse(stored);
      }
      return [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("forma_projects", JSON.stringify(projects));
  }, [projects]);
  useEffect(() => {
    localStorage.setItem("forma_folders", JSON.stringify(folders));
  }, [folders]);
  const addFolder = (name: string) => {
    setFolders((prev) => [
      ...prev,
      { id: Date.now().toString(), name, projectIds: [] },
    ]);
  };

  const moveProjectToFolder = (projectId: string, folderId: string) => {
    setFolders((prev) =>
      prev.map((folder) =>
        folder.id === folderId
          ? {
              ...folder,
              projectIds: folder.projectIds.includes(projectId)
                ? folder.projectIds
                : [...folder.projectIds, projectId],
            }
          : {
              ...folder,
              projectIds: folder.projectIds.filter((id) => id !== projectId),
            }
      )
    );
  };

  const removeProjectFromFolders = (projectId: string) => {
    setFolders((prev) =>
      prev.map((folder) => ({
        ...folder,
        projectIds: folder.projectIds.filter((id) => id !== projectId),
      }))
    );
  };

  // Add Project
  const addProject = (project: Omit<Project, "id">) => {
    setProjects((prev) => [...prev, { id: Date.now().toString(), ...project }]);
  };

  // Recurring project logic: when a project is marked completed, create next instance if recurrence is set
  const completeProject = (id: string) => {
    setProjects((prev) => {
      const project = prev.find((p) => p.id === id);
      if (!project) return prev;
      const updated = prev.map((p) =>
        p.id === id ? { ...p, status: "Completed" } : p
      );
      // If recurrence is set, create next instance
      if (
        project.recurrence &&
        project.recurrence.type !== "none" &&
        project.dueDate
      ) {
        let nextDueDate: string | undefined;
        const currentDue = new Date(project.dueDate);
        switch (project.recurrence.type) {
          case "daily":
            nextDueDate = new Date(
              currentDue.getTime() + 1 * 24 * 60 * 60 * 1000
            )
              .toISOString()
              .split("T")[0];
            break;
          case "weekly":
            nextDueDate = new Date(
              currentDue.getTime() + 7 * 24 * 60 * 60 * 1000
            )
              .toISOString()
              .split("T")[0];
            break;
          case "monthly":
            nextDueDate = new Date(
              currentDue.setMonth(currentDue.getMonth() + 1)
            )
              .toISOString()
              .split("T")[0];
            break;
          case "custom":
            if (project.recurrence.interval) {
              nextDueDate = new Date(
                currentDue.getTime() +
                  project.recurrence.interval * 24 * 60 * 60 * 1000
              )
                .toISOString()
                .split("T")[0];
            }
            break;
        }
        // Only add next instance if endDate is not reached
        if (
          nextDueDate &&
          (!project.recurrence.endDate ||
            nextDueDate <= project.recurrence.endDate)
        ) {
          updated.push({
            ...project,
            id: Date.now().toString(),
            status: "Idea",
            dueDate: nextDueDate,
          });
        }
      }
      return updated;
    });
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
  };

  // Delete Project
  const deleteProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  // Delete Folder
  const deleteFolder = (id: string) => {
    setFolders((prev) => prev.filter((folder) => folder.id !== id));
  };

  return (
    <ProjectContext.Provider
      value={{
        projects,
        folders,
        addProject,
        updateProject,
        deleteProject,
        addFolder,
        moveProjectToFolder,
        removeProjectFromFolders,
        completeProject,
        setFolders,
        deleteFolder,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

export default { ProjectContext, ProjectProvider };
