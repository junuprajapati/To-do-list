import React from "react";

function TodoList({ tasks, deleteTask }) {
  return (
    <div>
      {tasks.length === 0 ? (
        <p>No tasks available.</p>
      ) : (
        tasks.map((task, index) => (
          <div className="task" key={index}>
            <span>{task}</span>

            <button onClick={() => deleteTask(index)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default TodoList;