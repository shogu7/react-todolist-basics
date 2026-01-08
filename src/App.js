import { useState, useEffect } from "react";
import TaskList from "./components/taskList";
import tasksData from "./data/tasks.json";

function App() {
  // load tasks from localStorage or use default data from the JSON file
  // task = initial state and setTasks = function to update the state
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : tasksData;
  });

  // Save task to localStorage whenever tasks change using a useEffect hook
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Toggle task completion
  // Map task and for each verify if the id corresponds to the clicked one if so then toggle the completed state
  function toggleTask(id) {
    setTasks(tasks =>
      tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  // Logic to add a new task
  function addTask(name) {
    const newTask = {
      id: tasks.length ? tasks[tasks.length - 1].id + 1 : 0,
      name,
      completed: false,
    };
    setTasks([...tasks, newTask]);
    // duplicate the existing tasks and add the new task at the end of the array
  }

  // delete logic
  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id));
    // keep all tasks except the one with the matching id using filter
  }

  return (
    <div className="todoapp stack-large">
      <h1>TodoList !!! ;-;</h1>

      {/* form for adding tasks */}
      <form
        onSubmit={e => {
          e.preventDefault();
          const input = e.target.elements["new-todo-input"];
          const name = input.value.trim();
          if (name) {
            addTask(name);
            input.value = "";
          }
        }}
      >
        <h2 className="label-wrapper">
          <label htmlFor="new-todo-input" className="label__lg">
            New task to do&nbsp;?
          </label>
        </h2>
        <input
          type="text"
          id="new-todo-input"
          className="input input__lg"
          name="new-todo-input"
          autoComplete="off"
        />
        <button type="submit" className="btn btn__primary btn__lg">
          Add
        </button>
      </form>

      {/* list of task */}
      <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
    </div>
  );
}

export default App;
