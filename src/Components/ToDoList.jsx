// import React, { useState, useEffect } from "react";

// function ToDoList() {

//   const [tasks, setTasks] = useState([
//     { text: "Eat Breakfast", completed: false, priority: "Low", dueDate: "", reminder: "", reminded: false },
//     { text: "Take a shower", completed: false, priority: "Medium", dueDate: "", reminder: "", reminded: false },
//     { text: "Walk a dog", completed: false, priority: "High", dueDate: "", reminder: "", reminded: false }
//   ]);

//   const [task, setTask] = useState("");
//   const [priority, setPriority] = useState("Low");
//   const [searchTerm, setSearchTerm] = useState("");

//   const [dueDate, setDueDate] = useState("");
//   const [reminder, setReminder] = useState("");

//   // ⭐ Reminder checker — runs every 30 seconds
//   useEffect(() => {
//     const interval = setInterval(() => {
//       const now = new Date();

//       setTasks(prev =>
//         prev.map(t => {
//           if (t.reminder && !t.reminded && new Date(t.reminder) <= now) {
//             alert(`⏰ Reminder: ${t.text}`);
//             return { ...t, reminded: true };
//           }
//           return t;
//         })
//       );
//     }, 30000);

//     return () => clearInterval(interval);
//   }, []);

//   // ➕ Add task
//   const addTask = () => {
//     if (task.trim() === "") return;

//     const newTask = {
//       text: task,
//       completed: false,
//       priority,
//       dueDate,
//       reminder,
//       reminded: false
//     };

//     setTasks([...tasks, newTask]);

//     // reset fields
//     setTask("");
//     setPriority("Low");
//     setDueDate("");
//     setReminder("");
//   };

//   // 🗑 Delete task
//   const deleteTask = (index) => {
//     setTasks(tasks.filter((_, i) => i !== index));
//   };

//   // ✅ Toggle complete
//   const toggleComplete = (index) => {
//     const updated = [...tasks];
//     updated[index].completed = !updated[index].completed;
//     setTasks(updated);
//   };

//   // ⬆ Move up
//   const moveTaskUp = (index) => {
//     if (index === 0) return;
//     const updated = [...tasks];
//     [updated[index - 1], updated[index]] = [updated[index], updated[index - 1]];
//     setTasks(updated);
//   };

//   // ⬇ Move down
//   const moveTaskDown = (index) => {
//     if (index === tasks.length - 1) return;
//     const updated = [...tasks];
//     [updated[index], updated[index + 1]] = [updated[index + 1], updated[index]];
//     setTasks(updated);
//   };

//   // 🔍 Search filter
//   const filteredTasks = tasks.filter(t =>
//     t.text.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const isOverdue = (date) =>
//     date && new Date(date) < new Date();

//   return (
//     <div className="to-do-list">

//       <h1>To-Do List</h1>

//       {/* ➕ Task Input + Priority + Due date + Reminder */}
//       <div className="task-input-box">

//         <input
//           type="text"
//           value={task}
//           onChange={(e) => setTask(e.target.value)}
//           placeholder="Enter task"
//         />

//         <select value={priority} onChange={(e) => setPriority(e.target.value)}>
//           <option value="High">High</option>
//           <option value="Medium">Medium</option>
//           <option value="Low">Low</option>
//         </select>

//         <input
//           type="date"
//           value={dueDate}
//           onChange={(e) => setDueDate(e.target.value)}
//         />

//         <input
//           type="datetime-local"
//           value={reminder}
//           onChange={(e) => setReminder(e.target.value)}
//         />

//         <button onClick={addTask}>Add Task</button>
//       </div>

//       {/* 🔎 Search box */}
//       <input
//         type="text"
//         placeholder="Search tasks..."
//         value={searchTerm}
//         onChange={(e) => setSearchTerm(e.target.value)}
//       />

//       {/* 📝 Task list */}
//       <ol>
//         {filteredTasks.map((task, index) => (
//           <li key={index}>

//             <input
//               type="checkbox"
//               checked={task.completed}
//               onChange={() => toggleComplete(index)}
//             />

//             <span
//               style={{
//                 textDecoration: task.completed ? "line-through" : "none",
//                 opacity: task.completed ? 0.6 : 1
//               }}
//             >
//               {task.text} —{" "}
//               <span className={`priority ${task.priority.toLowerCase()}`}>
//                 {task.priority}
//               </span>
//             </span>

//             {/* 📅 Due Date */}
//             {task.dueDate && (
//               <span style={{ marginLeft: 10, color: isOverdue(task.dueDate) ? "red" : "green" }}>
//                 📅 Due: {task.dueDate}
//               </span>
//             )}

//             {/* ⏰ Reminder */}
//             {task.reminder && (
//               <span style={{ marginLeft: 10 }}>
//                 ⏰ Reminder: {task.reminder.replace("T", " ")}
//               </span>
//             )}

//             <button onClick={() => deleteTask(index)}>Delete</button>
//             <button onClick={() => moveTaskUp(index)}>👆</button>
//             <button onClick={() => moveTaskDown(index)}>👇</button>

//           </li>
//         ))}
//       </ol>

//     </div>
//   );
// }

// export default ToDoList;

import React, { useState } from "react";
import "./ToDoList.css";

function ToDoList() {

  const [tasks, setTasks] = useState([
    { text: "Eat Breakfast", completed: false, priority: "Low", due: "", reminder: "" },
    { text: "Take a shower", completed: false, priority: "Medium", due: "", reminder: "" },
    { text: "Walk a dog", completed: false, priority: "High", due: "", reminder: "" }
  ]);

  const [task, setTask] = useState("");
  const [priority, setPriority] = useState("Low");
  const [dueDate, setDueDate] = useState("");
  const [reminder, setReminder] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  

  // THEME
  const [theme, setTheme] = useState("light");

  const themes = [
    "light",
    "dark",
    "forest",
    "ocean",
    "sunset",
    "lavender",
    "whatsapp"
  ];

  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([
      ...tasks,
      { text: task, completed: false, priority, due: dueDate, reminder }
    ]);

    setTask("");
    setPriority("Low");
    setDueDate("");
    setReminder("");
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const toggleComplete = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };

  const moveTaskUp = (index) => {
    if (index === 0) return;
    const updated = [...tasks];
    [updated[index - 1], updated[index]] = [updated[index], updated[index - 1]];
    setTasks(updated);
  };

  const moveTaskDown = (index) => {
    if (index === tasks.length - 1) return;
    const updated = [...tasks];
    [updated[index], updated[index + 1]] = [updated[index + 1], updated[index]];
    setTasks(updated);
  };

  const filteredTasks = tasks.filter(t =>
    t.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page">

      <div className={`to-do-list animated-gradient theme-${theme}`}>

        <h1>To-Do List</h1>

        {/* Theme selector */}
        <div className="theme-box">
          <label>Theme:</label>
          <select value={theme} onChange={(e) => setTheme(e.target.value)}>
            {themes.map(t => (
              <option key={t} value={t}>{t.toUpperCase()}</option>
            ))}
          </select>
        </div>

        {/* Inputs row */}
        <div className="task-input-box">

          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter task"
          />

          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />

          <input type="time" value={reminder} onChange={(e) => setReminder(e.target.value)} />

          <button onClick={addTask}>Add Task</button>
        </div>

        {/* Search */}
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-box"
        />

        {/* Task List */}
        <ol>
          {filteredTasks.map((task, index) => (
            <li key={index}>

              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleComplete(index)}
              />

              <span
                className="task-text"
                style={{
                  textDecoration: task.completed ? "line-through" : "none",
                  opacity: task.completed ? 0.6 : 1
                }}
              >
                {task.text}

                <span className={`priority ${task.priority.toLowerCase()}`}>
                  {task.priority}
                </span>

                {task.due && <span className="due">⏳ {task.due}</span>}
                {task.reminder && <span className="reminder">🔔 {task.reminder}</span>}
              </span>

              <button onClick={() => deleteTask(index)}>Delete</button>
              <button onClick={() => moveTaskUp(index)}>👆</button>
              <button onClick={() => moveTaskDown(index)}>👇</button>

            </li>
          ))}
        </ol>

      </div>
    </div>
  );
}

export default ToDoList;