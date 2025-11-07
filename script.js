// Select elements
const input = document.getElementById("todo-input");
const addButton = document.getElementById("add-task-button");
const todoList = document.getElementById("todo-list");

// Load tasks from localStorage on page load
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Function to render tasks
function renderTasks() {
  todoList.innerHTML = ""; // Clear the list
  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    // Add slide-in animation with slight delay
    li.style.animation = `slideInRight 0.4s ease forwards`;
    li.style.animationDelay = `${index * 0.05}s`; // stagger tasks slightly

    const span = document.createElement("span");
    span.textContent = task;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => {
      li.style.animation = "slideOutRight 0.4s ease forwards";
      setTimeout(() => deleteTask(index), 400); // delete after animation
    });

    li.appendChild(span);
    li.appendChild(deleteButton);
    todoList.appendChild(li);
  });
}

// Function to add a new task
function addTask(taskText) {
  if (!taskText) return;
  tasks.push(taskText);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
  input.value = "";
}

// Function to delete a task
function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

// Add task on button click
addButton.addEventListener("click", () => {
  addTask(input.value.trim());
});

// Add task on Enter key press
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTask(input.value.trim());
  }
});

// Initial render
renderTasks();
