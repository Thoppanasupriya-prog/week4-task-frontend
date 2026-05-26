// =========================
// TASK MANAGER APP
// =========================

// ARRAY TO STORE TASKS
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// DOM ELEMENTS
const taskForm = document.getElementById("taskForm");
const taskName = document.getElementById("taskName");
const taskDescription = document.getElementById("taskDescription");
const taskList = document.getElementById("taskList");
const filterInput = document.getElementById("filterInput");

// DISPLAY TASKS ON LOAD
displayTasks(tasks);

// ADD TASK
taskForm.onsubmit = function (event) {
  event.preventDefault();

  const task = {
    id: Date.now(),
    name: taskName.value.trim(),
    description: taskDescription.value.trim()
  };

  tasks.push(task);
  saveTasks();
  displayTasks(tasks);

  taskForm.reset();
};

// DISPLAY TASKS
function displayTasks(taskArray) {
  taskList.innerHTML = "";

  taskArray.forEach((task) => {
    const div = document.createElement("div");
    div.classList.add("task");

    div.innerHTML = `
      <h3>${task.name}</h3>
      <p>${task.description}</p>
      <button class="deleteButton" onclick="deleteTask(${task.id})">
  🗑️Delete
</button>
    `;

    taskList.appendChild(div);
  });
}

// DELETE TASK
function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  displayTasks(tasks);
}

// FILTER TASKS
filterInput.onkeyup = function () {
  const searchText = filterInput.value.toLowerCase();

  const filteredTasks = tasks.filter(task =>
    task.name.toLowerCase().includes(searchText)
  );

  displayTasks(filteredTasks);
};

// SAVE TO LOCAL STORAGE
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}


// =========================
// WEATHER FEATURE (FIXED)
// =========================

const cityInput = document.getElementById("cityInput");
const weatherButton = document.getElementById("weatherButton");
const weatherResult = document.getElementById("weatherResult");

weatherButton.onclick = async function () {

  const city = cityInput.value.trim();

  if (!city) {
    weatherResult.innerHTML = "Please enter city name";
    return;
  }

  try {

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=b04f24f58f9d9e2150cbb83af60d04f5&units=metric`
    );

    const data = await response.json();

    if (!response.ok) {
      weatherResult.innerHTML = data.message;
      return;
    }

    weatherResult.innerHTML = `
      <h3>City: ${data.name}</h3>
      <p>Temperature: ${data.main.temp} °C</p>
    `;

  } catch (error) {
    weatherResult.innerHTML = "Network error. Try again.";
  }
};