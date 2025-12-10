import { Link } from "react-router-dom";
import { Project } from "../context/ProjectContext";

interface Props {
  project: Project;
}

const ProjectCard: React.FC<Props> = ({ project }) => {
  // Helper to format date for Google Calendar
  const formatDateForCalendar = (date: Date) => {
    // YYYYMMDDTHHmmssZ (all-day event)
    const y = date.getUTCFullYear();
    const m = String(date.getUTCMonth() + 1).padStart(2, "0");
    const d = String(date.getUTCDate()).padStart(2, "0");
    return `${y}${m}${d}`;
  };

  // Build Google Calendar URL
  const getCalendarUrl = () => {
    if (!project.dueDate) return "#";
    const start = formatDateForCalendar(new Date(project.dueDate));
    // All-day event, so end is next day
    const endDate = new Date(project.dueDate);
    endDate.setDate(endDate.getDate() + 1);
    const end = formatDateForCalendar(endDate);
    const text = encodeURIComponent(project.title);
    const details = encodeURIComponent(project.category || "Project");
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&dates=${start}/${end}&details=${details}`;
  };
  const statusColors: Record<string, string> = {
    Idea: "#ffd6a5",
    "In Progress": "#caffbf",
    Completed: "#bdb2ff",
  };

  // Calculate progress percentage
  const calculateProgress = () => {
    if (!project.checklist || project.checklist.length === 0) return 0;
    const completed = project.checklist.filter((item) => item.done).length;
    return Math.round((completed / project.checklist.length) * 100);
  };

  const progress = calculateProgress();

  // Check if due date is approaching or overdue
  const getDueDateStatus = () => {
    if (!project.dueDate) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(project.dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return { text: "Overdue", color: "#ff6b6b" };
    if (diffDays === 0) return { text: "Due today", color: "#ffa94d" };
    if (diffDays <= 3) return { text: `Due in ${diffDays}d`, color: "#ffd93d" };
    return { text: `Due ${due.toLocaleDateString()}`, color: "#8a77ff" };
  };

  const dueDateStatus = getDueDateStatus();

  return (
    <div
      className="card"
      style={{
        minHeight: 180,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transition: "0.3s ease",
        position: "relative",
      }}
    >
      {/* Status Badge */}
      <div
        style={{
          position: "absolute",
          top: 16,
          right: 16,
          background: statusColors[project.status] || "#e0e0e0",
          padding: "4px 12px",
          borderRadius: "12px",
          fontSize: "0.75rem",
          fontWeight: 600,
          color: "#3B3B58",
        }}
      >
        {project.status}
      </div>

      <div>
        <h3
          style={{
            margin: 0,
            fontSize: "1.5rem",
            background: "linear-gradient(120deg,#8f84ff,#eca8ff)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: 8,
            fontWeight: 700,
            paddingRight: "80px", // Space for status badge
          }}
        >
          {project.title}
        </h3>

        <p style={{ opacity: 0.7, margin: 0, fontSize: "0.95rem" }}>
          <span style={{ fontWeight: 700, color: "#ff922b", fontSize: "1rem" }}>
            <span
              style={{ fontWeight: 700, color: "#4B267D", fontSize: "1rem" }}
            >
              {project.category || "Creative project"}
            </span>
          </span>
        </p>

        {/* Tags */}
        {project.tags && project.tags.length > 0 && (
          <div
            style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 8 }}
          >
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                style={{
                  background: "#d1c4e9",
                  color: "#4B267D",
                  padding: "2px 10px",
                  borderRadius: "8px",
                  fontSize: "0.8rem",
                  fontWeight: 700,
                  border: "1px solid #4B267D",
                }}
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 3 && (
              <span
                style={{
                  color: "#4B267D",
                  fontSize: "0.8rem",
                  fontWeight: 700,
                  opacity: 0.7,
                }}
              >
                +{project.tags.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Due Date */}
        {dueDateStatus && (
          <div
            style={{
              marginTop: 8,
              fontSize: "0.85rem",
              fontWeight: 600,
              color: dueDateStatus.color,
              display: "flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            <span>📅</span>
            {dueDateStatus.text}
          </div>
        )}

        {/* Progress Bar */}
        {project.checklist && project.checklist.length > 0 && (
          <div style={{ marginTop: 12 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "0.75rem",
                marginBottom: 4,
                color: "#7a66ff",
                fontWeight: 600,
              }}
            >
              <span>Progress</span>
              <span>{progress}%</span>
            </div>
            <div
              style={{
                width: "100%",
                height: 6,
                background: "rgba(138, 119, 255, 0.2)",
                borderRadius: "10px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${progress}%`,
                  height: "100%",
                  background: "linear-gradient(90deg, #8a77ff, #b9a4ff)",
                  borderRadius: "10px",
                  transition: "width 0.3s ease",
                }}
              />
            </div>
          </div>
        )}
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 8,
          marginTop: 20,
        }}
      >
        <Link to={`/project/${project.id}`}>
          <button className="btn" style={{ width: "100%", padding: "12px 0" }}>
            Open →
          </button>
        </Link>
        {project.dueDate && (
          <a
            href={getCalendarUrl()}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "none" }}
          >
            <button
              className="btn"
              style={{ width: "100%", background: "#8a77ff", color: "#fff" }}
            >
              Add to Google Calendar
            </button>
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
