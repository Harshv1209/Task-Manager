import { memo, useCallback } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useTasks } from "../context/TaskContext";

export const TaskItem = memo(function TaskItem({ task }) {
  const { toggleTask, deleteTask } = useTasks();

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition: isDragging ? undefined : transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleToggle = useCallback(
    (e) => {
      e.stopPropagation();
      toggleTask(task.id);
    },
    [task.id, toggleTask]
  );

  const handleDelete = useCallback(
    (e) => {
      e.stopPropagation();
      e.preventDefault();
      deleteTask(task.id);
    },
    [task.id, deleteTask]
  );

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`task-item ${task.completed ? "completed" : ""} ${
        isDragging ? "dragging" : ""
      }`}
    >
      <div className="task-drag-handle" {...attributes} {...listeners}>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
          <circle cx="2" cy="2" r="1" />
          <circle cx="6" cy="2" r="1" />
          <circle cx="10" cy="2" r="1" />
          <circle cx="2" cy="6" r="1" />
          <circle cx="6" cy="6" r="1" />
          <circle cx="10" cy="6" r="1" />
          <circle cx="2" cy="10" r="1" />
          <circle cx="6" cy="10" r="1" />
          <circle cx="10" cy="10" r="1" />
        </svg>
      </div>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={handleToggle}
        className="task-checkbox"
        aria-label={`Mark task "${task.text}" as ${
          task.completed ? "pending" : "completed"
        }`}
      />
      <span className="task-text">{task.text}</span>
      <button
        onClick={handleDelete}
        onMouseDown={(e) => e.stopPropagation()}
        className="delete-button"
        aria-label={`Delete task "${task.text}"`}
        type="button"
      >
        ×
      </button>
    </div>
  );
});
