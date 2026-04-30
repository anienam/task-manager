import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  // Load from localStorage
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (savedTasks) setTasks(savedTasks);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!task.trim()) return alert("Please enter a task");

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTask("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === "completed") return t.completed;
    if (filter === "pending") return !t.completed;
    return true;
  });

  return (
    <div className="container">
      <h1>Task Manager</h1>

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter a task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>

      <div className="filters">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={filter === "completed" ? "active" : ""}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
        <button
          className={filter === "pending" ? "active" : ""}
          onClick={() => setFilter("pending")}
        >
          Pending
        </button>
      </div>

      {filteredTasks.length === 0 ? (
        <p className="empty">No tasks found</p>
      ) : (
        <ul>
          {filteredTasks.map((t) => (
            <li key={t.id} className={t.completed ? "done" : ""}>
              <span onClick={() => toggleTask(t.id)}>{t.text}</span>
              <button onClick={() => deleteTask(t.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  // return (
  //   <div className="container">
  //     <h1>Task Manager</h1>

  //     <div className="input-box">
  //       <input
  //         type="text"
  //         placeholder="Enter a task..."
  //         value={task}
  //         onChange={(e) => setTask(e.target.value)}
  //       />
  //       <button onClick={addTask}>Add</button>
  //     </div>

  //     <div className="filters">
  //       <button onClick={() => setFilter("all")}>All</button>
  //       <button onClick={() => setFilter("completed")}>Completed</button>
  //       <button onClick={() => setFilter("pending")}>Pending</button>
  //     </div>

  //     <ul>
  //       {filteredTasks.map((t) => (
  //         <li key={t.id} className={t.completed ? "done" : ""}>
  //           <span onClick={() => toggleTask(t.id)}>{t.text}</span>
  //           <button onClick={() => deleteTask(t.id)}>Delete</button>
  //         </li>
  //       ))}
  //     </ul>
  //   </div>
  // );
}

export default App;
