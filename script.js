let todos = [];

function renderTodos() {
  const list = document.getElementById("todoList");
  const searchText = document.getElementById("searchBox").value.toLowerCase();
  list.innerHTML = "";
  const filtered = todos.filter(t => t.label.toLowerCase().includes(searchText));
  filtered.forEach(todo => {
    const div = document.createElement("div");
    div.className = "todo-item";
    
    const span = document.createElement("span");
    span.textContent = todo.label;
    if (todo.isCompleted) span.className = "strike";

    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = todo.isCompleted;
    cb.onclick = function() { onChangeStatusTodo(todo.id); };

    const btn = document.createElement("button");
    btn.textContent = "Delete";
    btn.className = "del-btn";
    btn.onclick = function() { onDeleteTodo(todo.id); };

    div.appendChild(span);
    div.appendChild(btn);
    div.appendChild(cb);
    list.appendChild(div);
  });
}

function onSearchTodo() {
  renderTodos();
}

function onAddTodo() {
  const box = document.getElementById("addBox");
  const text = box.value.trim();
  if (text === "") return;
  const newTodo = { id: Date.now(), label: text, isCompleted: false };
  todos.push(newTodo);
  box.value = "";
  renderTodos();
}

function onDeleteTodo(id) {
  todos = todos.filter(t => t.id !== id);
  renderTodos();
}

function onChangeStatusTodo(id) {
  todos = todos.map(t => t.id === id ? { ...t, isCompleted: !t.isCompleted } : t);
  renderTodos();
}

document.getElementById("searchBox").oninput = onSearchTodo;
window.onload = renderTodos;
