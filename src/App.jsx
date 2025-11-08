import { useState, useCallback, useEffect } from "react";
import { TaskProvider } from "./context/TaskContext";
import { TaskForm } from "./components/TaskForm";
import { TaskList } from "./components/TaskList";
import { FilterButtons } from "./components/FilterButtons";
import { ThemeToggle } from "./components/ThemeToggle";
import { useLocalStorage } from "./hooks/useLocalStorage";
import "./App.css";

function AppContent() {
  const [filter, setFilter] = useState("all");
  const [theme, setTheme] = useLocalStorage("theme", "light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  }, [setTheme]);

  return (
    <div className={`app ${theme}`}>
      <div className="container">
        <header className="header">
          <h1 className="title">Task Manager</h1>
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </header>

        <TaskForm />

        <FilterButtons filter={filter} setFilter={setFilter} />

        <TaskList filter={filter} />
      </div>
    </div>
  );
}

function App() {
  return (
    <TaskProvider>
      <AppContent />
    </TaskProvider>
  );
}

export default App;
