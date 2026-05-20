let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const text = document.getElementById("task-input").value.trim();
  if (!text) return;

  const task = {
    id: Date.now(),
    text,
    category: document.getElementById("category-input").value,
    priority: document.getElementById("priority-input").value,
    dueDate: document.getElementById("due-date-input").value,
    completed: false
  };

  tasks.unshift(task);
  saveTasks();
  renderTasks();

  // Reset form
  document.getElementById("task-input").value = "";
  document.getElementById("due-date-input").value = "";
}

function toggleTask(id) {
  tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  renderTasks();
}

function clearCompleted() {
  tasks = tasks.filter(t => !t.completed);
  saveTasks();
  renderTasks();
}

function renderTasks() {
  const list = document.getElementById("task-list");
  const emptyState = document.getElementById("empty-state");

  let filtered = tasks;
  if (currentFilter === "active") filtered = tasks.filter(t => !t.completed);
  if (currentFilter === "completed") filtered = tasks.filter(t => t.completed);

  list.innerHTML = "";

  if (filtered.length === 0) {
    emptyState.style.display = "block";
  } else {
    emptyState.style.display = "none";
    filtered.forEach(task => {
      const li = document.createElement("li");
      li.className = `task-item ${task.priority} ${task.completed ? "completed" : ""}`;
      li.innerHTML = `
        <input type="checkbox" class="task-checkbox" ${task.completed ? "checked" : ""}
          onchange="toggleTask(${task.id})">
        <div class="task-content">
          <div class="task-text">${task.text}</div>
          <div class="task-meta">
            <span class="tag category">${getCategoryEmoji(task.category)} ${task.category}</span>
            <span class="tag priority-${task.priority}">● ${task.priority}</span>
            ${task.dueDate ? `<span class="tag due-date">📅 ${task.dueDate}</span>` : ""}
          </div>
        </div>
        <button class="delete-btn" onclick="deleteTask(${task.id})">
          <i class="fa-solid fa-trash"></i>
        </button>
      `;
      list.appendChild(li);
    });
  }

  // Update stats
  document.getElementById("total-tasks").textContent = `${tasks.length} task${tasks.length !== 1 ? "s" : ""}`;
  document.getElementById("completed-tasks").textContent = `${tasks.filter(t => t.completed).length} completed`;
}

function getCategoryEmoji(category) {
  const emojis = { personal: "👤", work: "💼", school: "🎓", other: "📌" };
  return emojis[category] || "📌";
}

// Filter buttons
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.getAttribute("data-filter");
    renderTasks();
  });
});

// Press Enter to add task
document.getElementById("task-input").addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

// Initial render
renderTasks();