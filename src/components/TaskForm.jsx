import { useState, useCallback } from "react";
import { useTasks } from "../context/TaskContext";

export function TaskForm() {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const { addTask } = useTasks();

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();

      if (!input.trim()) {
        setError("Task cannot be empty");
        return;
      }

      addTask(input);
      setInput("");
      setError("");
    },
    [input, addTask]
  );

  const handleChange = useCallback(
    (e) => {
      setInput(e.target.value);
      if (error) setError("");
    },
    [error]
  );

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <div className="form-group">
        <input
          type="text"
          value={input}
          onChange={handleChange}
          placeholder="Add a new task..."
          className={`task-input ${error ? "error" : ""}`}
          aria-label="Task input"
        />
        <button type="submit" className="add-button">
          Add Task
        </button>
      </div>
      {error && <p className="error-message">{error}</p>}
    </form>
  );
}
