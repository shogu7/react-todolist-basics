import React from "react";

function TaskList({ tasks, onToggle, onDelete }) {
    const remainingTasks = tasks.filter(t => !t.completed).length;
    // count tasks that are not completed, for the html part which shows "X remaining tasks"

    return (
        <>
            <h2 id="list-heading">
                {remainingTasks} tasks remaining
            </h2>

            <ul
                className="todo-list stack-large stack-exception"
                aria-labelledby="list-heading"
            >
                {tasks.map(task => (
                    <li key={task.id} className="todo stack-small">
                        <div className="c-cb">
                            {/* checked will toggle or not the checkbox using "task.completed" which is a boolean */}
                            {/* OnChange will call the onToggle function with the task id for every change */}
                            <input
                                id={`todo-${task.id}`}
                                type="checkbox"
                                checked={task.completed}
                                onChange={() => onToggle(task.id)}
                            />
                            <label className="todo-label" htmlFor={`todo-${task.id}`}>
                                {task.name}
                            </label>
                        </div>
                        <div className="btn-group">
                            <button
                                type="button"
                                className="btn btn__danger"
                                onClick={() => onDelete(task.id)}
                            >
                                Delete <span className="visually-hidden">{task.name}</span>
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </>
    );
}

export default TaskList;
