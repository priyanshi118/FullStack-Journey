const e = React.createElement;

function App() {
  const [tasks, setTasks] = React.useState([]);
  const [name, setName] = React.useState("");
  const [priority, setPriority] = React.useState("");

  async function addTask() {
    await fetch("http://localhost:5000/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, priority })
    });
    loadTasks();
  }

  async function loadTasks() {
    const res = await fetch("http://localhost:5000/tasks");
    const data = await res.json();
    setTasks(data);
  }

  React.useEffect(loadTasks, []);

  return e("div", { className: "box" },
    e("h3", null, "Priority Task Manager"),
    e("input", {
      placeholder: "Task name",
      onChange: e => setName(e.target.value)
    }),
    e("input", {
      placeholder: "Priority (1-3)",
      onChange: e => setPriority(e.target.value)
    }),
    e("button", { onClick: addTask }, "Add Task"),
    e("ul", null,
      tasks.map(t =>
        e("li", null, `${t.name} (Priority: ${t.priority})`)
      )
    )
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(e(App));
