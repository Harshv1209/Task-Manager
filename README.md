# Task Manager App

A modern, feature-rich Task Manager application built with React and Vite. This app demonstrates advanced React patterns including custom hooks, Context API, performance optimizations, and drag-and-drop functionality.

## ✨ Features

### Basic Features

- ✅ **Add Tasks** - Create new tasks with validation
- ✅ **Mark as Completed** - Toggle task completion status
- ✅ **Delete Tasks** - Remove tasks with smooth animations
- ✅ **Filter Tasks** - View All, Completed, or Pending tasks
- ✅ **Local Storage Persistence** - Tasks are automatically saved and restored

### Advanced React Features

- 🎣 **Custom Hooks** - `useLocalStorage` hook for persistent state management
- 🔄 **Context API** - Global state management without prop drilling
- ⚡ **Performance Optimization** - Uses `React.memo`, `useCallback`, and `useMemo` for optimal rendering
- ✔️ **Form Validation** - Prevents adding empty tasks with user feedback

### UI/UX Features

- 🌓 **Dark/Light Mode** - Toggle between themes with persistent preference
- 🎬 **Smooth Animations** - CSS transitions for adding, removing, and completing tasks
- 📱 **Responsive Design** - Mobile-first approach with optimized layouts
- 🖱️ **Drag & Drop** - Reorder tasks by dragging (using @dnd-kit)

## 📁 Project Structure

```
task-manager/
├── src/
│   ├── components/
│   │   ├── TaskForm.jsx          # Task input form with validation
│   │   ├── TaskItem.jsx          # Individual task item (memoized)
│   │   ├── TaskList.jsx          # Task list with drag-and-drop
│   │   ├── FilterButtons.jsx    # Filter controls (memoized)
│   │   └── ThemeToggle.jsx       # Dark/Light mode toggle (memoized)
│   ├── context/
│   │   └── TaskContext.jsx       # Context API for global state
│   ├── hooks/
│   │   └── useLocalStorage.js    # Custom hook for localStorage
│   ├── App.jsx                   # Main app component
│   ├── App.css                   # Application styles
│   ├── index.css                 # Global styles
│   └── main.jsx                  # Entry point
├── public/                        # Static assets
├── package.json                   # Dependencies and scripts
└── README.md                      # This file
```

## 🛠️ Technologies Used

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **@dnd-kit** - Drag and drop functionality
  - `@dnd-kit/core` - Core drag and drop functionality
  - `@dnd-kit/sortable` - Sortable list components
  - `@dnd-kit/utilities` - Utility functions

## 🎯 Key Implementation Details

### Custom Hook: `useLocalStorage`

- Synchronizes React state with localStorage
- Handles JSON serialization/deserialization
- Provides error handling for localStorage operations

### Context API Pattern

- `TaskProvider` wraps the app and manages global task state
- `useTasks` hook provides access to task operations
- Eliminates prop drilling through component tree

### Performance Optimizations

- **React.memo** - Prevents unnecessary re-renders of TaskItem, FilterButtons, and ThemeToggle
- **useCallback** - Memoizes event handlers to prevent child re-renders
- **useMemo** - Memoizes filtered task lists and computed values

### Drag and Drop

- Uses `@dnd-kit` library (modern alternative to react-beautiful-dnd)
- Supports both mouse and keyboard interactions
- Activation constraint prevents accidental drags
- Smooth animations during drag operations

### Animations

- **Slide In** - Tasks animate in when added
- **Slide Out** - Tasks animate out when deleted
- **Hover Effects** - Interactive feedback on buttons and items
- **Theme Transitions** - Smooth color transitions when switching themes

## 🎨 Styling

- **CSS Variables** - Theme-aware color system
- **Mobile-First** - Responsive design starting from mobile viewport
- **Dark Mode** - Complete dark theme with smooth transitions
- **Animations** - CSS keyframes for smooth user experience

## 📝 Usage

1. **Adding a Task:**

   - Type your task in the input field
   - Click "Add Task" or press Enter
   - Empty tasks are prevented with validation

2. **Completing a Task:**

   - Click the checkbox next to a task
   - Task will be marked as completed with visual feedback

3. **Deleting a Task:**

   - Click the × button on the right side of a task
   - Task will animate out and be removed

4. **Filtering Tasks:**

   - Click "All", "Pending", or "Completed" buttons
   - View will filter tasks accordingly

5. **Reordering Tasks:**

   - Click and hold the drag handle (⋮⋮) on the left
   - Drag to desired position
   - Release to drop

6. **Changing Theme:**
   - Click the theme toggle button (🌙/☀️) in the header
   - Theme preference is saved automatically



