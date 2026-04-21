const API_URL = "https://jsonplaceholder.typicode.com/todos";
let tasks = [];

// Load tasks from API
async function loadTasks() {
    const res = await fetch(API_URL + "?_limit=5");
    const data = await res.json();
    tasks = data;
    renderTasks();
}

function renderTasks() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");

        const text = document.createElement("span");
        text.textContent = task.title;

        const actions = document.createElement("div");
        actions.className = "actions";

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.onclick = () => editTask(task.id);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = () => deleteTask(task.id);

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(text);
        li.appendChild(actions);

        list.appendChild(li);
    });
}

// Add task
async function addTask() {
    const input = document.getElementById("taskInput");
    const title = input.value.trim();

    if (!title) return;

    const res = await fetch(API_URL, {
        method: "POST",
        body: JSON.stringify({ title, completed: false }),
        headers: { "Content-type": "application/json" }
    });

    const newTask = await res.json();
    tasks.unshift(newTask);
    input.value = "";
    renderTasks();
}

// Edit task
function editTask(id) {
    const newTitle = prompt("Edit task:");
    if (!newTitle) return;

    tasks = tasks.map(task =>
        task.id === id ? { ...task, title: newTitle } : task
    );

    renderTasks();
}

// Delete task
async function deleteTask(id) {
    await fetch(API_URL + "/" + id, { method: "DELETE" });
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
}

// Initialize
loadTasks();
