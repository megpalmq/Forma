import { useState, useContext } from "react";
import { ProjectContext } from "../context/ProjectContext";
import { motion } from "framer-motion";

interface ProjectFormProps {
  onClose: () => void;
}

const ProjectForm: React.FC<ProjectFormProps> = ({ onClose }) => {
  const ctx = useContext(ProjectContext);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [customCategory, setCustomCategory] = useState("");
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [dueDate, setDueDate] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState<string[]>([]);

  const predefinedCategories = [
    "Class Assignment",
    "Personal Project",
    "Work Project",
    "Research",
    "Design",
    "Development",
    "Writing",
    "Portfolio Piece",
  ];

  if (!ctx) return null;
  const { addProject } = ctx;

  const handleAddTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput("");
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Please enter a project title");
      return;
    }

    const finalCategory =
      category === "custom" ? customCategory.trim() : category;

    addProject({
      title,
      category: finalCategory || undefined,
      createdAt: Date.now(),
      status: "Idea",
      dueDate: dueDate || undefined,
      tags: tags.length > 0 ? tags : undefined,
    });

    onClose();
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      style={{
        background: "rgba(255, 255, 255, 0.8)",
        backdropFilter: "blur(20px)",
        padding: "24px",
        borderRadius: "18px",
        boxShadow: "0 8px 30px rgba(146, 136, 206, 0.3)",
        marginTop: "20px",
        marginBottom: "30px",
        border: "1px solid rgba(255, 255, 255, 0.6)",
      }}
    >
      <h3 style={{ marginTop: 0, color: "#7a66ff", fontWeight: 700 }}>
        Create New Project
      </h3>

      <input
        type="text"
        placeholder="Project title"
        className="input"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{
          width: "100%",
          marginTop: "12px",
        }}
      />

      <div style={{ marginTop: "12px" }}>
        <label
          style={{
            display: "block",
            marginBottom: 8,
            fontWeight: 600,
            color: "#7a66ff",
            fontSize: "0.9rem",
          }}
        >
          Category
        </label>
        <select
          className="input"
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setShowCustomInput(e.target.value === "custom");
          }}
          style={{
            width: "100%",
            marginTop: 0,
            cursor: "pointer",
          }}
        >
          <option value="">Select a category...</option>
          {predefinedCategories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
          <option value="custom">+ Add Custom Category</option>
        </select>
      </div>

      {showCustomInput && (
        <input
          type="text"
          placeholder="Enter custom category"
          className="input"
          value={customCategory}
          onChange={(e) => setCustomCategory(e.target.value)}
          style={{
            width: "100%",
            marginTop: "12px",
          }}
          autoFocus
        />
      )}

      <div style={{ marginTop: "12px" }}>
        <label
          style={{
            display: "block",
            marginBottom: 8,
            fontWeight: 600,
            color: "#7a66ff",
            fontSize: "0.9rem",
          }}
        >
          Due Date (Optional)
        </label>
        <input
          type="date"
          className="input"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          style={{
            width: "100%",
            marginTop: 0,
          }}
        />
      </div>

      <div style={{ marginTop: "12px" }}>
        <label
          style={{
            display: "block",
            marginBottom: 8,
            fontWeight: 600,
            color: "#7a66ff",
            fontSize: "0.9rem",
          }}
        >
          Tags (Optional)
        </label>
        <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
          <input
            type="text"
            placeholder="Add a tag..."
            className="input"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddTag();
              }
            }}
            style={{
              flex: 1,
              marginTop: 0,
            }}
          />
          <button
            type="button"
            onClick={handleAddTag}
            className="btn"
            style={{ padding: "8px 16px" }}
          >
            Add
          </button>
        </div>
        {tags.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {tags.map((tag) => (
              <span
                key={tag}
                style={{
                  background: "linear-gradient(145deg, #e8e0ff, #d5c9ff)",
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
                  type="button"
                  onClick={() => handleRemoveTag(tag)}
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

      <div style={{ display: "flex", gap: "10px", marginTop: "18px" }}>
        <button
          type="submit"
          className="btn"
          style={{
            background: "linear-gradient(145deg, #8a77ff, #a896ff)",
            color: "white",
          }}
        >
          Create
        </button>

        <button type="button" onClick={onClose} className="btn">
          Cancel
        </button>
      </div>
    </motion.form>
  );
};

export default ProjectForm;
