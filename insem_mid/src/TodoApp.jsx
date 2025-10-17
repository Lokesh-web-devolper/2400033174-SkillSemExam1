import React, { useRef, useState } from "react";

function TodoApp() {
  const inputRef = useRef(null); // like document.getElementById
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    const task = inputRef.current.value; // access input value like DOM
    if (task.trim() !== "") {
      setTasks([...tasks, task]);
      inputRef.current.value = ""; // clear input
    }
  };

  const removeTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div>
      <h1>Todo App (Using DOM Ref)</h1>

      <input ref={inputRef} placeholder="Enter task" />
      <button onClick={addTask}>Add</button>

      <ul>
        {tasks.map((t, i) => (
          <li key={i}>
            {t} <button onClick={() => removeTask(i)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;
