import { React, useState } from "react";
import "./Task.style.css";

function Task({ task, onDelete }) {
  const [isCompleted, setIsCompleted] = useState(false);
  return (
    <>
      <li className={`task ${isCompleted ? "completed" : ""}`}>
        <span>{task.Text}</span>
        <div className="task-actions">
          <button
            className="complete-btn"
            onClick={() => setIsCompleted(!isCompleted)}
          >
            ✔
          </button>
          <button
            className="delete-btn"
            onClick={onDelete}
          >
            ✖
          </button>
        </div>
      </li>
    </>
  );
}

export default Task;
