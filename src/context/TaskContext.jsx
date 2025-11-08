import { createContext, useContext, useCallback, useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useLocalStorage("tasks", []);

  const addTask = useCallback(
    (text) => {
      if (!text.trim()) return;

      const newTask = {
        id: Date.now().toString(),
        text: text.trim(),
        completed: false,
      };

      setTasks((prevTasks) => [...prevTasks, newTask]);
    },
    [setTasks]
  );

  const toggleTask = useCallback(
    (id) => {
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === id ? { ...task, completed: !task.completed } : task
        )
      );
    },
    [setTasks]
  );

  const deleteTask = useCallback(
    (id) => {
      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
    },
    [setTasks]
  );

  const reorderTasks = useCallback(
    (draggedId, targetId) => {
      setTasks((prevTasks) => {
        const draggedIndex = prevTasks.findIndex(
          (task) => task.id === draggedId
        );
        const targetIndex = prevTasks.findIndex((task) => task.id === targetId);

        if (draggedIndex === -1 || targetIndex === -1) return prevTasks;

        const result = Array.from(prevTasks);
        const [removed] = result.splice(draggedIndex, 1);
        result.splice(targetIndex, 0, removed);
        return result;
      });
    },
    [setTasks]
  );

  const value = useMemo(
    () => ({
      tasks,
      addTask,
      toggleTask,
      deleteTask,
      reorderTasks,
    }),
    [tasks, addTask, toggleTask, deleteTask, reorderTasks]
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTasks must be used within a TaskProvider");
  }
  return context;
}
