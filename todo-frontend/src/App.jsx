import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://127.0.0.1:8000/api/tasks/";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const loadTasks = async () => {
    const res = await axios.get(API);
    setTasks(res.data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const addTask = async () => {
    if (!title.trim()) return;
    await axios.post(API, { title, completed: false });
    setTitle("");
    loadTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(API + id + "/");
    loadTasks();
  };

  const toggleTask = async (task) => {
    await axios.put(API + task.id + "/", {
      ...task,
      completed: !task.completed,
    });
    loadTasks();
  };

  return (
    <div className="container">
      <h1>📝 To-Do List</h1>

      <div className="input-group">
        <input
          type="text"
          placeholder="Enter a task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className="task-item">
            <span
              className={task.completed ? "completed" : ""}
              onClick={() => toggleTask(task)}
            >
              {task.title}
            </span>

            <button
              className="delete-btn"
              onClick={() => deleteTask(task.id)}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;