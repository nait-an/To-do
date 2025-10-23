import React from "react";
import "./List.style.css";
import Task from "./Task.component";

function ListCo({ tasks, handleDelete }) {
  return (
    <>
      <ul
        id="task-list"
        className="task-list"
      >
        {tasks.map((task, index) => (
          <Task
            key={task.id}
            task={task}
            onDelete={() => handleDelete(index)}
          />
        ))}
      </ul>
    </>
  );
}

export default ListCo;
