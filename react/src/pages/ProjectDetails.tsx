import { useParams, Link, useNavigate } from "react-router-dom";
import { useContext, useState, useEffect, useRef } from "react";
import { ProjectContext, Project } from "../context/ProjectContext";
import { motion } from "framer-motion";

const ProjectDetails: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const ctx = useContext(ProjectContext);

  if (!ctx) return <div>Loading...</div>;

  const { projects, updateProject, deleteProject } = ctx;
  const project = projects.find((p) => p.id === id);

  const [local, setLocal] = useState<Project | null>(project ?? null);
  const [previewMode, setPreviewMode] = useState(false);
  const [showSaveMessage, setShowSaveMessage] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const confettiTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setLocal(project ?? null);
    // Scroll to top when component mounts or project changes
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [project]);

  if (!local) return <div>Project not found</div>;

  const updateField = (field: keyof Project, value: any) => {
    setLocal((prev) => (prev ? { ...prev, [field]: value } : prev));
  };

  const save = () => {
    updateProject(local.id, local);
    setShowSaveMessage(true);
    setTimeout(() => setShowSaveMessage(false), 2000);
  };

  const handleDelete = () => {
    if (confirm("Delete this project?")) {
      deleteProject(local.id);
      navigate("/");
    }
  };

  const handleDone = () => {
    updateProject(local.id, { ...local, status: "Completed" });
    setShowConfetti(true);
    confettiTimeout.current = setTimeout(() => setShowConfetti(false), 2500);
  };

  return (
    <motion.div
      className="container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      style={{ position: "relative" }}
    >
      {/* Confetti Animation */}
      {showConfetti && (
        <div
          style={{
            position: "fixed",
            left: 0,
            top: 0,
            width: "100vw",
            height: "100vh",
            pointerEvents: "none",
            zIndex: 9999,
          }}
        >
          {/* Simple confetti SVGs */}
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              initial={{
                x: Math.random() * window.innerWidth,
                y: -40,
                rotate: Math.random() * 360,
                scale: 0.8 + Math.random() * 0.4,
              }}
              animate={{
                y: window.innerHeight + 40,
                rotate: Math.random() * 360,
              }}
              transition={{
                duration: 2 + Math.random(),
                ease: "easeIn",
              }}
              style={{
                position: "absolute",
                left: 0,
                top: 0,
              }}
            >
              <svg width="18" height="18">
                <circle
                  cx="9"
                  cy="9"
                  r="7"
                  fill={
                    ["#8a77ff", "#e896ff", "#ffd166", "#06d6a0", "#ff6b6b"][
                      i % 5
                    ]
                  }
                  opacity={0.8}
                />
              </svg>
            </motion.div>
          ))}
        </div>
      )}

      {/* Save notification */}
      {showSaveMessage && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          style={{
            position: "fixed",
            top: 30,
            right: 30,
            background: "linear-gradient(145deg, #caffbf, #9bf6b0)",
            color: "#2d6930",
            padding: "16px 24px",
            borderRadius: "16px",
            boxShadow: "0 8px 24px rgba(156, 255, 169, 0.4)",
            fontWeight: 600,
            zIndex: 1000,
          }}
        >
          ✓ Project saved successfully!
        </motion.div>
      )}

      {/* HEADER CARD */}
      <div
        className="card"
        style={{
          marginBottom: 30,
          padding: "32px",
          textAlign: "left",
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: "2.8rem",
            background: "linear-gradient(120deg, #a89cff, #f6c8ff)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontWeight: 800,
            letterSpacing: "-0.5px",
          }}
        >
          {local.title}
        </h1>

        <p style={{ opacity: 0.75, marginTop: 8, fontSize: "1.05rem" }}>
          {local.category}
        </p>

        {local.description && (
          <p
            style={{
              marginTop: 16,
              padding: "16px",
              background: "rgba(255, 255, 255, 0.4)",
              borderRadius: "12px",
              lineHeight: 1.6,
              color: "#3B3B58",
            }}
          >
            {local.description}
          </p>
        )}

        <div
          style={{ display: "flex", gap: 12, marginTop: 18, flexWrap: "wrap" }}
        >
          <button className="btn" onClick={save}>
            <span style={{ marginRight: 6 }}>💾</span>
            Save
          </button>
          <button
            className="btn"
            onClick={handleDelete}
            style={{ background: "#ffe3e3", color: "#d64545" }}
          >
            <span style={{ marginRight: 6 }}>×</span>
            Delete
          </button>
          <Link to="/">
            <button className="btn">
              <span style={{ marginRight: 6 }}>←</span>
              Back
            </button>
          </Link>
          <button
            className="btn"
            onClick={() => setPreviewMode(!previewMode)}
            style={{
              background: previewMode
                ? "linear-gradient(145deg, #a89cff, #c8b0ff)"
                : "linear-gradient(145deg, #ffffff, #f5f2ff)",
              color: previewMode ? "white" : "#7a66ff",
            }}
          >
            {previewMode ? (
              <>
                <span style={{ marginRight: 6 }}>✎</span>
                Edit Mode
              </>
            ) : (
              <>
                <span style={{ marginRight: 6 }}>👁</span>
                Preview Case Study
              </>
            )}
          </button>
        </div>
      </div>

      {!previewMode && (
        <>
          {/* DUE DATE & TAGS */}
          <div className="card" style={{ marginBottom: 24 }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 20,
              }}
            >
              <div>
                <h2
                  style={{
                    marginBottom: 12,
                    fontSize: "1.4rem",
                    color: "#8a77ff",
                    fontWeight: 600,
                  }}
                >
                  <span style={{ marginRight: 8, opacity: 0.7 }}>📅</span>
                  Due Date
                </h2>
                <input
                  type="date"
                  className="input"
                  value={local.dueDate ?? ""}
                  onChange={(e) =>
                    updateField("dueDate", e.target.value || undefined)
                  }
                  style={{ marginTop: 0 }}
                />
              </div>

              <div>
                <h2
                  style={{
                    marginBottom: 12,
                    fontSize: "1.4rem",
                    color: "#8a77ff",
                    fontWeight: 600,
                  }}
                >
                  <span style={{ marginRight: 8, opacity: 0.7 }}>🏷️</span>
                  Tags
                </h2>
                <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                  <input
                    type="text"
                    placeholder="Add a tag..."
                    className="input"
                    style={{ flex: 1, marginTop: 0 }}
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        const input = e.currentTarget;
                        const tag = input.value.trim();
                        if (tag && !(local.tags || []).includes(tag)) {
                          updateField("tags", [...(local.tags || []), tag]);
                          input.value = "";
                        }
                      }
                    }}
                  />
                </div>
                {local.tags && local.tags.length > 0 && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {local.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          background:
                            "linear-gradient(145deg, #e8e0ff, #d5c9ff)",
                          color: "#5a4ba8",
                          padding: "4px 10px",
                          borderRadius: "12px",
                          fontSize: "0.85rem",
                          fontWeight: 600,
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 6,
                        }}
                      >
                        {tag}
                        <button
                          onClick={() => {
                            updateField(
                              "tags",
                              local.tags!.filter((t) => t !== tag)
                            );
                          }}
                          style={{
                            background: "none",
                            border: "none",
                            color: "#5a4ba8",
                            cursor: "pointer",
                            padding: 0,
                            fontSize: "1rem",
                            lineHeight: 1,
                          }}
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* DESCRIPTION */}
          <div className="card" style={{ marginBottom: 24 }}>
            <h2
              style={{
                marginBottom: 12,
                fontSize: "1.4rem",
                color: "#8a77ff",
                fontWeight: 600,
              }}
            >
              <span style={{ marginRight: 8, opacity: 0.7 }}>📄</span>
              Description
            </h2>
            <textarea
              className="input"
              style={{ height: 120 }}
              placeholder="What is this project about?"
              value={local.description ?? ""}
              onChange={(e) => updateField("description", e.target.value)}
            />
          </div>

          {/* NOTES */}
          <div className="card" style={{ marginBottom: 24 }}>
            <h2
              style={{
                marginBottom: 12,
                fontSize: "1.4rem",
                color: "#8a77ff",
                fontWeight: 600,
              }}
            >
              <span style={{ marginRight: 8, opacity: 0.7 }}>📝</span>
              Notes
            </h2>
            <textarea
              className="input"
              style={{ height: 150 }}
              placeholder="Keep track of ideas, research, and thoughts..."
              value={local.notes ?? ""}
              onChange={(e) => updateField("notes", e.target.value)}
            />
          </div>

          {/* CHECKLIST */}
          <div className="card" style={{ marginBottom: 24 }}>
            <h2
              style={{
                marginBottom: 12,
                fontSize: "1.4rem",
                color: "#8a77ff",
                fontWeight: 600,
              }}
            >
              <span style={{ marginRight: 8, opacity: 0.7 }}>☑</span>
              Checklist
            </h2>

            {(local.checklist ?? []).map((item, index) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginBottom: 14,
                }}
              >
                <input
                  type="checkbox"
                  checked={item.done}
                  onChange={(e) => {
                    const updated = [...(local.checklist ?? [])];
                    updated[index] = { ...item, done: e.target.checked };
                    updateField("checklist", updated);
                  }}
                />

                <input
                  className="input"
                  style={{ flex: 1 }}
                  value={item.text}
                  onChange={(e) => {
                    const updated = [...(local.checklist ?? [])];
                    updated[index] = { ...item, text: e.target.value };
                    updateField("checklist", updated);
                  }}
                />

                <button
                  className="btn"
                  onClick={() => {
                    const updated = (local.checklist ?? []).filter(
                      (_, i) => i !== index
                    );
                    updateField("checklist", updated);
                  }}
                  style={{ background: "#ffe3e3", color: "#d64545" }}
                >
                  ✕
                </button>
              </div>
            ))}

            <button
              className="btn"
              onClick={() => {
                const newItem = {
                  id: Date.now().toString(),
                  text: "",
                  done: false,
                };
                updateField("checklist", [...(local.checklist ?? []), newItem]);
              }}
            >
              + Add Checklist Item
            </button>
            {/* COMMENTS SECTION */}
            <div className="card" style={{ marginBottom: 24 }}>
              <h2
                style={{
                  marginBottom: 12,
                  fontSize: "1.4rem",
                  color: "#8a77ff",
                  fontWeight: 600,
                }}
              >
                <span style={{ marginRight: 8, opacity: 0.7 }}>💬</span>
                Comments
              </h2>
              <div style={{ marginBottom: 12 }}>
                <input
                  type="text"
                  className="input"
                  placeholder="Your name"
                  id="comment-author"
                  style={{ marginBottom: 8 }}
                />
                <textarea
                  className="input"
                  id="comment-text"
                  placeholder="Add a comment..."
                  style={{ height: 60, marginBottom: 8 }}
                />
                <button
                  className="btn"
                  onClick={() => {
                    const authorInput = document.getElementById(
                      "comment-author"
                    ) as HTMLInputElement;
                    const textInput = document.getElementById(
                      "comment-text"
                    ) as HTMLTextAreaElement;
                    const author = authorInput.value.trim() || "Anonymous";
                    const text = textInput.value.trim();
                    if (text) {
                      const newComment = {
                        id: Date.now().toString(),
                        author,
                        text,
                        date: new Date().toISOString(),
                      };
                      updateField("comments", [
                        ...(local.comments ?? []),
                        newComment,
                      ]);
                      textInput.value = "";
                    }
                  }}
                  style={{ fontWeight: 700 }}
                >
                  + Add Comment
                </button>
              </div>
              <div>
                {(local.comments ?? []).length === 0 ? (
                  <div style={{ opacity: 0.7, fontSize: "0.95rem" }}>
                    No comments yet.
                  </div>
                ) : (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 12,
                    }}
                  >
                    {local.comments?.map((comment) => (
                      <div
                        key={comment.id}
                        style={{
                          background: "#f5f2ff",
                          borderRadius: 10,
                          padding: 12,
                        }}
                      >
                        <div
                          style={{
                            fontWeight: 600,
                            color: "#7a66ff",
                            marginBottom: 4,
                          }}
                        >
                          {comment.author}
                        </div>
                        <div style={{ fontSize: "0.98rem", color: "#3B3B58" }}>
                          {comment.text}
                        </div>
                        <div
                          style={{
                            fontSize: "0.8rem",
                            color: "#8a77ff",
                            marginTop: 4,
                            opacity: 0.7,
                          }}
                        >
                          {new Date(comment.date).toLocaleString()}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* ACTIVITY LOG SECTION */}
            <div className="card" style={{ marginBottom: 24 }}>
              <h2
                style={{
                  marginBottom: 12,
                  fontSize: "1.4rem",
                  color: "#8a77ff",
                  fontWeight: 600,
                }}
              >
                <span style={{ marginRight: 8, opacity: 0.7 }}>📜</span>
                Activity Log
              </h2>
              <div>
                {(local.activityLog ?? []).length === 0 ? (
                  <div style={{ opacity: 0.7, fontSize: "0.95rem" }}>
                    No activity yet.
                  </div>
                ) : (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                    }}
                  >
                    {local.activityLog?.map((entry) => (
                      <div
                        key={entry.id}
                        style={{
                          background: "#e8e0ff",
                          borderRadius: 8,
                          padding: 10,
                        }}
                      >
                        <div style={{ fontWeight: 600, color: "#5a4ba8" }}>
                          {entry.action}
                        </div>
                        <div style={{ fontSize: "0.9rem", color: "#3B3B58" }}>
                          {entry.details}
                        </div>
                        <div
                          style={{
                            fontSize: "0.8rem",
                            color: "#8a77ff",
                            marginTop: 2,
                            opacity: 0.7,
                          }}
                        >
                          {new Date(entry.date).toLocaleString()}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* LINKS */}
          <div className="card" style={{ marginBottom: 24 }}>
            <h2
              style={{
                marginBottom: 12,
                fontSize: "1.4rem",
                color: "#8a77ff",
                fontWeight: 600,
              }}
            >
              <span style={{ marginRight: 8, opacity: 0.7 }}>🔗</span>
              Links & Assets
            </h2>

            {(local.links ?? []).map((item, index) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  gap: 12,
                  marginBottom: 14,
                  alignItems: "center",
                }}
              >
                <input
                  className="input"
                  style={{ flex: 1 }}
                  placeholder="https://..."
                  value={item.url}
                  onChange={(e) => {
                    const updated = [...(local.links ?? [])];
                    updated[index] = { ...item, url: e.target.value };
                    updateField("links", updated);
                  }}
                />

                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      padding: "10px 16px",
                      background: "linear-gradient(145deg, #d4e7ff, #c4d9ff)",
                      color: "#4169e1",
                      borderRadius: "14px",
                      textDecoration: "none",
                      fontWeight: 600,
                      fontSize: "0.9rem",
                    }}
                  >
                    Open ↗
                  </a>
                )}

                <button
                  className="btn"
                  onClick={() => {
                    const updated = (local.links ?? []).filter(
                      (_, i) => i !== index
                    );
                    updateField("links", updated);
                  }}
                  style={{ background: "#ffe3e3", color: "#d64545" }}
                >
                  ✕
                </button>
              </div>
            ))}

            <button
              className="btn"
              onClick={() => {
                const newLink = {
                  id: Date.now().toString(),
                  url: "",
                };
                updateField("links", [...(local.links ?? []), newLink]);
              }}
            >
              + Add Link
            </button>
          </div>

          {/* FILES & ATTACHMENTS */}
          <div className="card" style={{ marginBottom: 24 }}>
            <h2
              style={{
                marginBottom: 12,
                fontSize: "1.4rem",
                color: "#8a77ff",
                fontWeight: 600,
              }}
            >
              <span style={{ marginRight: 8, opacity: 0.7 }}>📎</span>
              Files & Attachments
            </h2>

            {(local.files ?? []).map((file, index) => (
              <div
                key={file.id}
                style={{
                  display: "flex",
                  gap: 12,
                  marginBottom: 14,
                  alignItems: "center",
                  background: "rgba(138, 119, 255, 0.08)",
                  padding: "12px 16px",
                  borderRadius: "12px",
                }}
              >
                {/* Image preview if file is an image */}
                {file.url && file.type && file.type.startsWith("image") && (
                  <img
                    src={file.url}
                    alt={file.name}
                    style={{
                      width: 48,
                      height: 48,
                      objectFit: "cover",
                      borderRadius: 8,
                      boxShadow: "0 2px 8px rgba(138,119,255,0.12)",
                      marginRight: 8,
                    }}
                  />
                )}
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontWeight: 600,
                      color: "#7a66ff",
                      marginBottom: 4,
                    }}
                  >
                    {file.name || "Untitled file"}
                  </div>
                  {file.type && (
                    <div
                      style={{
                        fontSize: "0.85rem",
                        opacity: 0.7,
                        color: "#3B3B58",
                      }}
                    >
                      {file.type}
                      {file.size && ` • ${(file.size / 1024).toFixed(1)} KB`}
                    </div>
                  )}
                </div>

                {file.url && (
                  <a
                    href={file.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      padding: "8px 14px",
                      background: "linear-gradient(145deg, #8a77ff, #b19bff)",
                      color: "#fff",
                      borderRadius: "10px",
                      fontSize: "0.9rem",
                      fontWeight: 600,
                      textDecoration: "none",
                      transition: "all 0.2s ease",
                    }}
                  >
                    View
                  </a>
                )}

                <button
                  className="btn"
                  onClick={() => {
                    const updated = (local.files ?? []).filter(
                      (_, i) => i !== index
                    );
                    updateField("files", updated);
                  }}
                  style={{ background: "#ffe3e3", color: "#d64545" }}
                >
                  ✕
                </button>
              </div>
            ))}

            <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
              <input
                type="file"
                id={`file-input-${local.id}`}
                style={{ display: "none" }}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    // Create object URL for local file
                    const fileUrl = URL.createObjectURL(file);
                    const newFile = {
                      id: Date.now().toString(),
                      name: file.name,
                      url: fileUrl,
                      type:
                        file.type || file.name.split(".").pop()?.toUpperCase(),
                      size: file.size,
                    };
                    updateField("files", [...(local.files ?? []), newFile]);
                  }
                }}
              />
              <button
                className="btn"
                onClick={() => {
                  document.getElementById(`file-input-${local.id}`)?.click();
                }}
                style={{ fontWeight: 700, flex: 1 }}
              >
                📁 Browse Files
              </button>
              <input
                type="text"
                className="input"
                placeholder="Or paste URL"
                id={`file-url-${local.id}`}
                style={{ flex: 2 }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    const urlInput = e.target as HTMLInputElement;
                    if (urlInput.value.trim()) {
                      const fileName =
                        urlInput.value.split("/").pop() || "File";
                      const newFile = {
                        id: Date.now().toString(),
                        name: fileName,
                        url: urlInput.value.trim(),
                        type: fileName.split(".").pop()?.toUpperCase(),
                      };
                      updateField("files", [...(local.files ?? []), newFile]);
                      urlInput.value = "";
                    }
                  }
                }}
              />
              <button
                className="btn"
                onClick={() => {
                  const urlInput = document.getElementById(
                    `file-url-${local.id}`
                  ) as HTMLInputElement;

                  if (urlInput.value.trim()) {
                    const fileName = urlInput.value.split("/").pop() || "File";
                    const newFile = {
                      id: Date.now().toString(),
                      name: fileName,
                      url: urlInput.value.trim(),
                      type: fileName.split(".").pop()?.toUpperCase(),
                    };
                    updateField("files", [...(local.files ?? []), newFile]);
                    urlInput.value = "";
                  }
                }}
                style={{ fontWeight: 700 }}
              >
                + Add URL
              </button>
            </div>
          </div>
        </>
      )}

      {/* CASE STUDY BUILDER */}
      <div className="card" style={{ marginBottom: 40 }}>
        <h2
          style={{
            marginBottom: 18,
            fontSize: "1.6rem",
            color: "#8a77ff",
            fontWeight: 700,
            background: "linear-gradient(120deg, #8a77ff, #e896ff)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          <span
            style={{
              marginRight: 8,
              opacity: 0.7,
              background: "none",
              WebkitTextFillColor: "#8a77ff",
            }}
          >
            ✎
          </span>
          Case Study Builder
        </h2>

        {previewMode ? (
          // PREVIEW MODE
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            style={{
              background: "rgba(255, 255, 255, 0.5)",
              padding: "28px",
              borderRadius: "16px",
            }}
          >
            <div style={{ marginBottom: 32 }}>
              <h3
                style={{
                  color: "#7a66ff",
                  fontSize: "1.3rem",
                  marginBottom: 12,
                  fontWeight: 700,
                }}
              >
                Overview
              </h3>
              <p style={{ lineHeight: 1.7, color: "#3B3B58" }}>
                {local.caseStudy?.overview || "No overview provided yet."}
              </p>
            </div>

            <div style={{ marginBottom: 32 }}>
              <h3
                style={{
                  color: "#7a66ff",
                  fontSize: "1.3rem",
                  marginBottom: 12,
                  fontWeight: 700,
                }}
              >
                Problem
              </h3>
              <p style={{ lineHeight: 1.7, color: "#3B3B58" }}>
                {local.caseStudy?.problem ||
                  "No problem statement provided yet."}
              </p>
            </div>

            <div style={{ marginBottom: 32 }}>
              <h3
                style={{
                  color: "#7a66ff",
                  fontSize: "1.3rem",
                  marginBottom: 12,
                  fontWeight: 700,
                }}
              >
                Process
              </h3>
              <p
                style={{
                  lineHeight: 1.7,
                  color: "#3B3B58",
                  whiteSpace: "pre-wrap",
                }}
              >
                {local.caseStudy?.process ||
                  "No process description provided yet."}
              </p>
            </div>

            <div>
              <h3
                style={{
                  color: "#7a66ff",
                  fontSize: "1.3rem",
                  marginBottom: 12,
                  fontWeight: 700,
                }}
              >
                Outcome
              </h3>
              <p style={{ lineHeight: 1.7, color: "#3B3B58" }}>
                {local.caseStudy?.outcome || "No outcome described yet."}
              </p>
            </div>
          </motion.div>
        ) : (
          // EDIT MODE
          <>
            {/* Overview */}
            <div style={{ marginBottom: 20 }}>
              <label
                style={{
                  display: "block",
                  marginBottom: 8,
                  fontWeight: 600,
                  color: "#7a66ff",
                }}
              >
                Overview
              </label>
              <textarea
                className="input"
                style={{ height: 100 }}
                placeholder="Brief overview of the project..."
                value={local.caseStudy?.overview ?? ""}
                onChange={(e) =>
                  updateField("caseStudy", {
                    ...local.caseStudy,
                    overview: e.target.value,
                  })
                }
              />
            </div>

            {/* Problem */}
            <div style={{ marginBottom: 20 }}>
              <label
                style={{
                  display: "block",
                  marginBottom: 8,
                  fontWeight: 600,
                  color: "#7a66ff",
                }}
              >
                Problem
              </label>
              <textarea
                className="input"
                style={{ height: 120 }}
                placeholder="What problem did this project solve?"
                value={local.caseStudy?.problem ?? ""}
                onChange={(e) =>
                  updateField("caseStudy", {
                    ...local.caseStudy,
                    problem: e.target.value,
                  })
                }
              />
            </div>

            {/* Process */}
            <div style={{ marginBottom: 20 }}>
              <label
                style={{
                  display: "block",
                  marginBottom: 8,
                  fontWeight: 600,
                  color: "#7a66ff",
                }}
              >
                Process
              </label>
              <textarea
                className="input"
                style={{ height: 140 }}
                placeholder="Describe your creative process..."
                value={local.caseStudy?.process ?? ""}
                onChange={(e) =>
                  updateField("caseStudy", {
                    ...local.caseStudy,
                    process: e.target.value,
                  })
                }
              />
            </div>

            {/* Outcome */}
            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: 8,
                  fontWeight: 600,
                  color: "#7a66ff",
                }}
              >
                Outcome
              </label>
              <textarea
                className="input"
                style={{ height: 120 }}
                placeholder="What was the result?"
                value={local.caseStudy?.outcome ?? ""}
                onChange={(e) =>
                  updateField("caseStudy", {
                    ...local.caseStudy,
                    outcome: e.target.value,
                  })
                }
              />
            </div>
          </>
        )}
      </div>

      <div style={{ textAlign: "center", margin: "40px 0 0 0" }}>
        {local.status !== "Completed" && (
          <button
            className="btn"
            style={{
              padding: "16px 40px",
              fontSize: "1.15rem",
              fontWeight: 700,
              borderRadius: "22px",
              background: "linear-gradient(120deg, #b19bff 60%, #f9c9ff 100%)",
              color: "#fff",
              boxShadow: "0 4px 18px rgba(138, 119, 255, 0.18)",
              cursor: "pointer",
            }}
            onClick={handleDone}
          >
            Done with Project
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default ProjectDetails;
