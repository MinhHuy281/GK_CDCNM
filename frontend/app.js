const todoListEl = document.getElementById("todo-list");
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const healthEl = document.getElementById("health-json");
const aboutNameEl = document.getElementById("about-name");
const aboutIdEl = document.getElementById("about-id");
const aboutClassEl = document.getElementById("about-class");

async function api(path, options = {}) {
  const response = await fetch(`/api${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (response.status === 204) {
    return null;
  }

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }
  return data;
}

function renderTodos(todos) {
  todoListEl.innerHTML = "";

  if (!todos.length) {
    const empty = document.createElement("li");
    empty.textContent = "No tasks yet.";
    todoListEl.appendChild(empty);
    return;
  }

  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.className = `todo-item ${todo.completed ? "done" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.addEventListener("change", async () => {
      await api(`/todos/${todo.id}`, {
        method: "PUT",
        body: JSON.stringify({ completed: checkbox.checked }),
      });
      await loadTodos();
    });

    const text = document.createElement("span");
    text.textContent = todo.title;

    const actions = document.createElement("div");

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", async () => {
      await api(`/todos/${todo.id}`, { method: "DELETE" });
      await loadTodos();
    });

    actions.appendChild(deleteBtn);
    li.appendChild(checkbox);
    li.appendChild(text);
    li.appendChild(actions);
    todoListEl.appendChild(li);
  });
}

async function loadTodos() {
  const todos = await api("/todos");
  renderTodos(todos);
}

async function loadMeta() {
  const [health, about] = await Promise.all([
    fetch("/api/health").then((r) => r.json()),
    fetch("/api/about").then((r) => r.json()),
  ]);

  healthEl.textContent = JSON.stringify(health, null, 2);
  aboutNameEl.textContent = about.fullName;
  aboutIdEl.textContent = about.studentId;
  aboutClassEl.textContent = about.className;
}

todoForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const title = todoInput.value.trim();
  if (!title) {
    return;
  }

  await api("/todos", {
    method: "POST",
    body: JSON.stringify({ title }),
  });

  todoInput.value = "";
  await loadTodos();
});

(async function init() {
  await Promise.all([loadTodos(), loadMeta()]);
})();
