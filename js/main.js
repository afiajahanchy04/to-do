// main.js: the only file that connects api.js and ui.js.

import { fetchTasks } from "./api.js";
import { showLoading, showLoadError, showFormError, renderTasks } from "./ui.js";

const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const addButton = document.querySelector("#add-button");
const taskList = document.querySelector("#task-list");

// All tasks live here, in memory. A refresh loads them from the API again.
let tasks = [];

async function loadTasks() {
  showLoading();

  try {
    tasks = await fetchTasks();
    renderTasks(tasks);
  } catch (error) {
    showLoadError();
  }

  // The button starts disabled so a task cannot be added while the list is loading
  addButton.disabled = false;
}

function addTask(title) {
  const newTask = { id: Date.now(), title: title, completed: false };
  tasks = [newTask, ...tasks];
  renderTasks(tasks);
}

function toggleTask(id) {
  const task = tasks.find((task) => task.id === id);
  task.completed = !task.completed;
  renderTasks(tasks);
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  renderTasks(tasks);
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = taskInput.value.trim();

  if (title === "") {
    showFormError("Please enter a task title.");
    return;
  }

  showFormError("");
  addTask(title);
  taskInput.value = "";
});

// One listener on the list handles every checkbox, even for tasks added later
taskList.addEventListener("change", (event) => {
  const item = event.target.closest(".task-item");
  toggleTask(Number(item.dataset.id));
});

taskList.addEventListener("click", (event) => {
  if (event.target.matches(".delete-button")) {
    const item = event.target.closest(".task-item");
    deleteTask(Number(item.dataset.id));
  }
});

loadTasks();
