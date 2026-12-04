// ui.js: builds and updates the HTML. Nothing else.

const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");
const message = document.querySelector("#message");
const formError = document.querySelector("#form-error");

export function showLoading() {
  message.textContent = "Loading tasks...";
}

export function showLoadError() {
  message.textContent =
    "Sorry, the tasks could not be loaded. Please check your internet connection and refresh the page.";
}

export function showFormError(text) {
  formError.textContent = text;
}

// Clears the old list and draws it again from the tasks array
export function renderTasks(tasks) {
  taskList.innerHTML = "";

  for (const task of tasks) {
    taskList.append(createTaskItem(task));
  }

  const completedTasks = tasks.filter((task) => task.completed);
  taskCount.textContent = `${completedTasks.length} of ${tasks.length} completed`;

  if (tasks.length === 0) {
    message.textContent = "No tasks yet. Add your first task above.";
  } else {
    message.textContent = "";
  }
}

// Builds one <li> with a checkbox, the title and a delete button
function createTaskItem(task) {
  const item = document.createElement("li");
  item.className = "task-item";
  item.dataset.id = task.id;

  const label = document.createElement("label");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;

  const title = document.createElement("span");
  title.textContent = task.title;

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "delete-button";
  deleteButton.textContent = "Delete";

  if (task.completed) {
    item.classList.add("completed");
  }

  label.append(checkbox, title);
  item.append(label, deleteButton);
  return item;
}
