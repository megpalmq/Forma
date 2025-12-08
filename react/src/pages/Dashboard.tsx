import { useContext, useState } from "react";
import { ProjectContext } from "../context/ProjectContext";
import ProjectForm from "../components/ProjectForm";
import ProjectCard from "../components/ProjectCards";
import { motion, AnimatePresence } from "framer-motion";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

const Dashboard: React.FC = () => {
  const ctx = useContext(ProjectContext);
  const [showForm, setShowForm] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [darkMode, setDarkMode] = useState(false);
  const [showNotification, setShowNotification] = useState(true);

  // Toggle dark mode class on body
  const handleToggleDarkMode = () => {
    setDarkMode((prev) => {
      const next = !prev;
      if (next) {
        document.body.classList.add("dark-mode");
      } else {
        document.body.classList.remove("dark-mode");
      }
      return next;
    });
  };

  if (!ctx)
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          gap: 20,
        }}
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            width: "60px",
            height: "60px",
          }}
        >
          <svg
            width="60"
            height="60"
            viewBox="0 0 60 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient
                id="loadingGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#8a77ff" />
                <stop offset="100%" stopColor="#e896ff" />
              </linearGradient>
            </defs>
            <motion.path
              d="M30 5 L50 17.5 L50 42.5 L30 55 L10 42.5 L10 17.5 Z"
              stroke="url(#loadingGradient)"
              strokeWidth="4"
              fill="none"
            />
            <circle cx="30" cy="30" r="8" fill="url(#loadingGradient)" />
          </svg>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            fontSize: "1.2rem",
            fontWeight: 600,
            color: "#8a77ff",
          }}
        >
          Loading Forma...
        </motion.div>
      </motion.div>
    );
  const {
    projects,
    folders,
    addFolder,
    moveProjectToFolder,
    removeProjectFromFolders,
  } = ctx;

  const getStats = () => {
    const total = projects.length;
    const completed = projects.filter((p) => p.status === "Completed").length;
    const inProgress = projects.filter(
      (p) => p.status === "In Progress"
    ).length;
    const ideas = projects.filter((p) => p.status === "Idea").length;

    let totalTasks = 0;
    let completedTasks = 0;
    projects.forEach((p) => {
      if (p.checklist && p.checklist.length > 0) {
        totalTasks += p.checklist.length;
        completedTasks += p.checklist.filter((item) => item.done).length;
      }
    });

    const overallProgress =
      totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const dueSoon = projects.filter((p) => {
      if (!p.dueDate) return false;
      const due = new Date(p.dueDate);
      const diffDays = Math.ceil(
        (due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
      );
      return diffDays >= 0 && diffDays <= 7;
    }).length;

    const overdue = projects.filter((p) => {
      if (!p.dueDate) return false;
      const due = new Date(p.dueDate);
      const now = new Date();
      now.setHours(0, 0, 0, 0);
      return due.getTime() < now.getTime();
    });

    return {
      total,
      completed,
      inProgress,
      ideas,
      overallProgress,
      dueSoon,
      overdue,
    };
  };

  const stats = getStats();

  const projectsInFolders = folders.flatMap((f) => f.projectIds);
  const ungroupedProjects = projects.filter(
    (p) => !projectsInFolders.includes(p.id)
  );

  const handleCreateFolder = () => {
    if (newFolderName.trim()) {
      addFolder(newFolderName.trim());
      setNewFolderName("");
    }
  };

  const onDragEnd = (result: any) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId.startsWith("folder-")) {
      moveProjectToFolder(
        draggableId,
        destination.droppableId.replace("folder-", "")
      );
    } else if (destination.droppableId === "ungrouped-projects") {
      removeProjectFromFolders(draggableId);
    }
  };

  return (
    <motion.div
      className="container"
      style={{ paddingTop: 20 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Notification Banner for upcoming/overdue projects */}
      {showNotification && (stats.dueSoon > 0 || stats.overdue.length > 0) && (
        <div
          style={{
            background: "linear-gradient(90deg, #ff6b6b 0%, #ffc107 100%)",
            color: "#fff",
            padding: "16px 32px",
            borderRadius: "12px",
            marginBottom: "24px",
            fontWeight: 600,
            fontSize: "1.1rem",
            boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
            position: "relative",
            zIndex: 100,
          }}
        >
          <span>
            {stats.overdue.length > 0 && (
              <>
                ⚠️ <strong>{stats.overdue.length}</strong> project
                {stats.overdue.length > 1 ? "s" : ""} overdue!
              </>
            )}
            {stats.dueSoon > 0 && (
              <>
                {stats.overdue.length > 0 ? " · " : ""}⏰{" "}
                <strong>{stats.dueSoon}</strong> project
                {stats.dueSoon > 1 ? "s" : ""} due soon
              </>
            )}
          </span>
          <button
            style={{
              background: "rgba(255,255,255,0.15)",
              border: "none",
              color: "#fff",
              fontWeight: 700,
              fontSize: "1.2rem",
              borderRadius: "8px",
              padding: "4px 12px",
              cursor: "pointer",
              marginLeft: "16px",
              transition: "background 0.2s",
            }}
            onClick={() => setShowNotification(false)}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "rgba(255,255,255,0.25)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "rgba(255,255,255,0.15)")
            }
          >
            ✕
          </button>
        </div>
      )}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 40,
          gap: 40,
        }}
      >
        {/* Dark Mode Toggle Button */}
        <button
          className="btn"
          style={{ position: "absolute", top: 24, right: 32, zIndex: 10 }}
          onClick={handleToggleDarkMode}
        >
          {darkMode ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                width: "48px",
                height: "48px",
                position: "relative",
              }}
            >
              <svg
                width="48"
                height="48"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient
                    id="logoGradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#8a77ff" />
                    <stop offset="100%" stopColor="#e896ff" />
                  </linearGradient>
                </defs>
                <motion.path
                  d="M24 4 L40 14 L40 34 L24 44 L8 34 L8 14 Z"
                  stroke="url(#logoGradient)"
                  strokeWidth="3"
                  fill="none"
                  animate={{
                    d: [
                      "M24 4 L40 14 L40 34 L24 44 L8 34 L8 14 Z",
                      "M24 8 L38 16 L38 32 L24 40 L10 32 L10 16 Z",
                      "M24 4 L40 14 L40 34 L24 44 L8 34 L8 14 Z",
                    ],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <motion.circle
                  cx="24"
                  cy="24"
                  r="6"
                  fill="url(#logoGradient)"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </svg>
            </motion.div>

            <h1
              style={{
                margin: 0,
                fontSize: "5.5rem",
                color: "#ffffff",
                fontWeight: 800,
                letterSpacing: "-0.5px",
                position: "relative",
              }}
            >
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                style={{ display: "inline-block" }}
              >
                Forma
              </motion.span>
            </h1>
          </div>

          <p
            style={{
              fontSize: "1.15rem",
              opacity: 0.85,
              color: "#3B3B58",
              marginTop: 6,
              letterSpacing: "0.3px",
              fontWeight: 500,
            }}
          >
            Where your creative projects take shape
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="card"
            style={{
              width: 280,
              padding: 20,
            }}
          >
            {(() => {
              const now = new Date();
              const currentMonth = now.getMonth();
              const currentYear = now.getFullYear();
              const currentDate = now.getDate();

              const firstDay = new Date(currentYear, currentMonth, 1).getDay();
              const daysInMonth = new Date(
                currentYear,
                currentMonth + 1,
                0
              ).getDate();

              const projectsByDate: { [key: number]: any[] } = {};
              projects.forEach((p) => {
                if (p.dueDate) {
                  const dueDate = new Date(p.dueDate);
                  if (
                    dueDate.getMonth() === currentMonth &&
                    dueDate.getFullYear() === currentYear
                  ) {
                    const day = dueDate.getDate();
                    if (!projectsByDate[day]) projectsByDate[day] = [];
                    projectsByDate[day].push(p);
                  }
                }
              });

              return (
                <>
                  <div
                    style={{
                      fontSize: "1.1rem",
                      fontWeight: 700,
                      color: "#8a77ff",
                      marginBottom: 12,
                      textAlign: "center",
                    }}
                  >
                    {now.toLocaleDateString("en-US", {
                      month: "long",
                      year: "numeric",
                    })}
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(7, 1fr)",
                      gap: 4,
                      marginBottom: 8,
                    }}
                  >
                    {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
                      <div
                        key={day}
                        style={{
                          textAlign: "center",
                          fontSize: "0.75rem",
                          fontWeight: 600,
                          color: "#8a77ff",
                          opacity: 0.7,
                        }}
                      >
                        {day}
                      </div>
                    ))}
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(7, 1fr)",
                      gap: 4,
                    }}
                  >
                    {Array.from({ length: firstDay }).map((_, i) => (
                      <div key={`empty-${i}`} style={{ aspectRatio: "1" }} />
                    ))}

                    {Array.from({ length: daysInMonth }).map((_, i) => {
                      const day = i + 1;
                      const isToday = day === currentDate;
                      const hasProjects = projectsByDate[day]?.length > 0;

                      return (
                        <div
                          key={day}
                          onClick={() =>
                            hasProjects ? setSelectedDate(day) : null
                          }
                          style={{
                            aspectRatio: "1",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            borderRadius: 8,
                            background: isToday
                              ? "linear-gradient(135deg, #8a77ff, #b19bff)"
                              : "transparent",
                            color: isToday ? "#fff" : "#3B3B58",
                            fontSize: "0.85rem",
                            fontWeight: isToday ? 700 : 500,
                            position: "relative",
                            border: isToday
                              ? "none"
                              : "1px solid rgba(138, 119, 255, 0.15)",
                            cursor: hasProjects ? "pointer" : "default",
                            transition: "all 0.2s ease",
                          }}
                          onMouseEnter={(e) => {
                            if (hasProjects) {
                              e.currentTarget.style.transform = "scale(1.1)";
                              e.currentTarget.style.background = isToday
                                ? "linear-gradient(135deg, #7a66ff, #a89cff)"
                                : "rgba(138, 119, 255, 0.12)";
                            }
                          }}
                          onMouseLeave={(e) => {
                            if (hasProjects) {
                              e.currentTarget.style.transform = "scale(1)";
                              e.currentTarget.style.background = isToday
                                ? "linear-gradient(135deg, #8a77ff, #b19bff)"
                                : "transparent";
                            }
                          }}
                        >
                          {day}
                          {hasProjects && (
                            <div
                              style={{
                                position: "absolute",
                                bottom: 3,
                                width: 5,
                                height: 5,
                                borderRadius: "50%",
                                background: isToday ? "#fff" : "#ff6b6b",
                              }}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {selectedDate !== null && projectsByDate[selectedDate] && (
                    <div
                      style={{
                        marginTop: 16,
                        padding: 16,
                        background: "rgba(138, 119, 255, 0.08)",
                        borderRadius: 12,
                        border: "1px solid rgba(138, 119, 255, 0.2)",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          marginBottom: 12,
                        }}
                      >
                        <h4
                          style={{
                            margin: 0,
                            fontSize: "0.95rem",
                            color: "#3B3B58",
                            fontWeight: 600,
                          }}
                        >
                          Projects Due on{" "}
                          {new Date(
                            currentYear,
                            currentMonth,
                            selectedDate
                          ).toLocaleDateString("en-US", {
                            month: "long",
                            day: "numeric",
                          })}
                        </h4>
                        <button
                          onClick={() => setSelectedDate(null)}
                          style={{
                            background: "transparent",
                            border: "none",
                            color: "#8a77ff",
                            fontSize: "1.2rem",
                            cursor: "pointer",
                            padding: 4,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            borderRadius: 4,
                            transition: "background 0.2s",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background =
                              "rgba(138, 119, 255, 0.15)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = "transparent";
                          }}
                        >
                          ✕
                        </button>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 8,
                        }}
                      >
                        {projectsByDate[selectedDate].map((project) => (
                          <div
                            key={project.id}
                            onClick={() => {
                              window.location.hash = `#/project/${project.id}`;
                            }}
                            style={{
                              padding: "10px 12px",
                              background: "#fff",
                              borderRadius: 8,
                              cursor: "pointer",
                              transition: "all 0.2s",
                              border: "1px solid rgba(138, 119, 255, 0.15)",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.transform =
                                "translateX(4px)";
                              e.currentTarget.style.borderColor = "#8a77ff";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.transform = "translateX(0)";
                              e.currentTarget.style.borderColor =
                                "rgba(138, 119, 255, 0.15)";
                            }}
                          >
                            <div
                              style={{
                                fontWeight: 600,
                                fontSize: "0.9rem",
                                color: "#3B3B58",
                              }}
                            >
                              {project.title}
                            </div>
                            <div
                              style={{
                                fontSize: "0.8rem",
                                color: "#8a77ff",
                                marginTop: 2,
                              }}
                            >
                              {Math.round(project.progress)}% Complete
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              );
            })()}
          </motion.div>

          {projects.length > 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="card"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: 32,
                minWidth: 240,
              }}
            >
              <div style={{ position: "relative", width: 180, height: 180 }}>
                {/* Background Circle */}
                <svg
                  width="180"
                  height="180"
                  style={{ transform: "rotate(-90deg)" }}
                >
                  <circle
                    cx="90"
                    cy="90"
                    r="75"
                    fill="none"
                    stroke="rgba(138, 119, 255, 0.15)"
                    strokeWidth="16"
                  />
                  <circle
                    cx="90"
                    cy="90"
                    r="75"
                    fill="none"
                    stroke="url(#headerGradient)"
                    strokeWidth="16"
                    strokeDasharray={`${
                      (stats.overallProgress / 100) * 471
                    } 471`}
                    strokeLinecap="round"
                    style={{ transition: "stroke-dasharray 0.6s ease" }}
                  />
                  <defs>
                    <linearGradient
                      id="headerGradient"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#8a77ff" />
                      <stop offset="100%" stopColor="#e896ff" />
                    </linearGradient>
                  </defs>
                </svg>
                <div
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontSize: "3rem",
                      fontWeight: 800,
                      background: "linear-gradient(120deg, #8a77ff, #e896ff)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      lineHeight: 1,
                    }}
                  >
                    {stats.overallProgress}%
                  </div>
                  <div
                    style={{
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      color: "#7a66ff",
                      marginTop: 8,
                      opacity: 0.8,
                    }}
                  >
                    Complete
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      <button
        className="btn"
        onClick={() => setShowForm(true)}
        style={{
          marginBottom: 20,
          padding: "14px 28px",
          borderRadius: "20px",
          fontSize: "1.05rem",
          fontWeight: 700,
        }}
      >
        <span style={{ marginRight: 8, fontSize: "1.2rem" }}>+</span>
        New Project
      </button>

      <AnimatePresence>
        {showForm && <ProjectForm onClose={() => setShowForm(false)} />}
      </AnimatePresence>

      {projects.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 16,
            marginBottom: 30,
          }}
        >
          <div
            className="card"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: 24,
            }}
          >
            <div
              style={{
                fontSize: "3rem",
                fontWeight: 800,
                background: "linear-gradient(120deg, #8a77ff, #e896ff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {stats.total}
            </div>
            <p
              style={{
                margin: 0,
                fontSize: "0.95rem",
                fontWeight: 600,
                color: "#7a66ff",
              }}
            >
              Total Projects
            </p>
            <div
              style={{
                marginTop: 12,
                fontSize: "0.85rem",
                color: "#3B3B58",
                opacity: 0.7,
              }}
            >
              {stats.completed} completed • {stats.inProgress} in progress
            </div>
          </div>

          {stats.dueSoon > 0 && (
            <div
              className="card"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: 24,
                background:
                  "linear-gradient(145deg, rgba(255, 169, 77, 0.15), rgba(255, 107, 107, 0.15))",
              }}
            >
              <div
                style={{
                  fontSize: "3rem",
                  fontWeight: 800,
                  color: "#ff922b",
                }}
              >
                {stats.dueSoon}
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  color: "#ff6b6b",
                }}
              >
                Due This Week
              </p>
              <p
                style={{
                  marginTop: 8,
                  fontSize: "0.85rem",
                  color: "#3B3B58",
                  opacity: 0.7,
                }}
              >
                Stay on track! 🎯
              </p>
            </div>
          )}

          <div
            className="card"
            style={{
              display: "flex",
              flexDirection: "column",
              padding: 20,
              gap: 10,
            }}
          >
            <p
              style={{
                margin: 0,
                fontSize: "0.95rem",
                fontWeight: 700,
                color: "#7a66ff",
                marginBottom: 4,
              }}
            >
              By Status
            </p>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontSize: "0.9rem", color: "#3B3B58" }}>
                💡 Ideas
              </span>
              <span
                style={{
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  color: "#8a77ff",
                }}
              >
                {stats.ideas}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontSize: "0.9rem", color: "#3B3B58" }}>
                🚀 In Progress
              </span>
              <span
                style={{
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  color: "#8a77ff",
                }}
              >
                {stats.inProgress}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontSize: "0.9rem", color: "#3B3B58" }}>
                ✓ Completed
              </span>
              <span
                style={{
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  color: "#8a77ff",
                }}
              >
                {stats.completed}
              </span>
            </div>
          </div>
        </motion.div>
      )}

      {projects.filter((p) => p.dueDate).length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="card"
          style={{ marginBottom: 30, padding: 24 }}
        >
          <h2
            style={{
              marginBottom: 20,
              fontSize: "1.6rem",
              color: "#8a77ff",
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <span>📅</span>
            Calendar View
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
              gap: 12,
            }}
          >
            {projects
              .filter((p) => p.dueDate)
              .sort(
                (a, b) =>
                  new Date(a.dueDate!).getTime() -
                  new Date(b.dueDate!).getTime()
              )
              .map((project) => {
                const dueDate = new Date(project.dueDate!);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                const diffDays = Math.ceil(
                  (dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
                );

                let bgColor = "rgba(138, 119, 255, 0.08)";
                let borderColor = "#b19bff";
                if (diffDays < 0) {
                  bgColor = "rgba(255, 107, 107, 0.12)";
                  borderColor = "#ff6b6b";
                } else if (diffDays === 0) {
                  bgColor = "rgba(255, 146, 43, 0.12)";
                  borderColor = "#ff922b";
                } else if (diffDays <= 3) {
                  bgColor = "rgba(255, 193, 7, 0.12)";
                  borderColor = "#ffc107";
                }

                return (
                  <a
                    key={project.id}
                    href={`#/project/${project.id}`}
                    style={{
                      textDecoration: "none",
                      background: bgColor,
                      padding: 14,
                      borderRadius: 12,
                      border: `2px solid ${borderColor}`,
                      transition: "all 0.2s ease",
                      display: "block",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-3px)";
                      e.currentTarget.style.boxShadow =
                        "0 6px 16px rgba(0,0,0,0.1)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    <div
                      style={{
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        color: borderColor,
                        marginBottom: 6,
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                      }}
                    >
                      {dueDate.toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </div>
                    <div
                      style={{
                        fontWeight: 600,
                        color: "#3B3B58",
                        marginBottom: 4,
                        fontSize: "0.95rem",
                      }}
                    >
                      {project.title}
                    </div>
                    <div
                      style={{
                        fontSize: "0.8rem",
                        opacity: 0.7,
                        color: "#3B3B58",
                      }}
                    >
                      {diffDays < 0
                        ? `${Math.abs(diffDays)}d overdue`
                        : diffDays === 0
                        ? "Due today"
                        : `${diffDays}d remaining`}
                    </div>
                  </a>
                );
              })}
          </div>
        </motion.div>
      )}

      <DragDropContext onDragEnd={onDragEnd}>
        <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
          <input
            type="text"
            className="input"
            placeholder="New folder name"
            value={newFolderName}
            onChange={(e) => setNewFolderName(e.target.value)}
            style={{ maxWidth: 220 }}
          />
          <button
            className="btn"
            onClick={handleCreateFolder}
            style={{ fontWeight: 700 }}
          >
            + New Folder
          </button>
        </div>

        <div style={{ display: "flex", gap: 20, marginBottom: 30 }}>
          {folders.map((folder) => (
            <Droppable droppableId={`folder-${folder.id}`} key={folder.id}>
              {(provided) => (
                <div
                  className="card"
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  style={{ minWidth: 220, minHeight: 120, padding: 18 }}
                >
                  <div
                    style={{
                      fontWeight: 700,
                      color: "#7a66ff",
                      marginBottom: 8,
                    }}
                  >
                    {folder.name}
                  </div>
                  {folder.projectIds.length === 0 && (
                    <div
                      style={{
                        opacity: 0.6,
                        fontSize: "0.95rem",
                      }}
                    >
                      Drop projects here
                    </div>
                  )}
                  {folder.projectIds.map((pid, idx) => {
                    const proj = projects.find((p) => p.id === pid);
                    if (!proj) return null;
                    return (
                      <Draggable
                        draggableId={proj.id}
                        index={idx}
                        key={proj.id}
                      >
                        {(provided) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            style={{
                              marginBottom: 8,
                              ...provided.draggableProps.style,
                            }}
                          >
                            <ProjectCard project={proj} />
                          </div>
                        )}
                      </Draggable>
                    );
                  })}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          ))}
        </div>

        <Droppable droppableId="ungrouped-projects" direction="horizontal">
          {(provided) => (
            <section
              className="grid"
              style={{ marginTop: 30 }}
              ref={provided.innerRef}
              {...provided.droppableProps}
            >
              {ungroupedProjects.length === 0 ? (
                <motion.div
                  className="card"
                  style={{
                    padding: 50,
                    textAlign: "center",
                    fontSize: "1.1rem",
                    opacity: 0.8,
                    gridColumn: "1 / -1",
                  }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 0.8, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <p
                    style={{
                      margin: 0,
                      marginBottom: 8,
                      fontWeight: 600,
                      fontSize: "1.2rem",
                    }}
                  >
                    No projects yet!
                  </p>
                  <p style={{ margin: 0, opacity: 0.7 }}>
                    Click <strong>New Project</strong> above to get started
                  </p>
                </motion.div>
              ) : (
                ungroupedProjects.map((p, index) => (
                  <Draggable draggableId={p.id} index={index} key={p.id}>
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        style={provided.draggableProps.style}
                      >
                        <ProjectCard project={p} />
                      </div>
                    )}
                  </Draggable>
                ))
              )}
              {provided.placeholder}
            </section>
          )}
        </Droppable>
      </DragDropContext>
    </motion.div>
  );
};

export default Dashboard;
