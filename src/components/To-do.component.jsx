import React from "react";
import "./To-do.style.css";
import App from "../App";

function ToDO({ handleChange, handleAddTask, task }) {
  return (
    <div className="todo-input">
      <input
        type="text"
        id="task-input"
        value={task.Text}
        onChange={handleChange}
        placeholder="Add a new task..."
      />
      <button onClick={handleAddTask}>Add</button>
    </div>
  );
}

export default ToDO;
