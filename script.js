 // === To-Do List App ===

// Load tasks from localStorage when page loads
document.addEventListener("DOMContentLoaded", loadTasks);

// Select elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// === Add Task Function ===
addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");
  li.innerHTML = `
    <span>${taskText}</span>
    <div class="actions">
      <button class="done-btn">✔</button>
      <button class="delete-btn">✖</button>
    </div>
  `;

  taskList.appendChild(li);
  saveTask(taskText);
  taskInput.value = "";

  li.querySelector(".done-btn").addEventListener("click", () => {
    li.classList.toggle("done");
    updateStorage();
  });

  li.querySelector(".delete-btn").addEventListener("click", () => {
    li.remove();
    updateStorage();
  });
}

// === Save Task to Local Storage ===
function saveTask(taskText) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push({ text: taskText, done: false });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// === Load Tasks ===
function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${task.text}</span>
      <div class="actions">
        <button class="done-btn">✔</button>
        <button class="delete-btn">✖</button>
      </div>
    `;
    if (task.done) li.classList.add("done");

    taskList.appendChild(li);

    li.querySelector(".done-btn").addEventListener("click", () => {
      li.classList.toggle("done");
      updateStorage();
    });

    li.querySelector(".delete-btn").addEventListener("click", () => {
      li.remove();
      updateStorage();
    });
  });
}

// ===
