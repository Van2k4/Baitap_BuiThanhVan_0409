const MSSV = "221A010409";   
const lastDigit = parseInt(MSSV[MSSV.length - 1]);
const STORAGE_KEY = "tasks_" + MSSV;


window.onload = loadTasks;

function addTask() {
    let name = document.getElementById("taskName").value.trim();
    let priority = document.getElementById("priority").value;

    if (name === "") {
        alert("Nhập tên công việc!");
        return;
    }

    let task = { name, priority };

    // Lưu vào localStorage
    let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    tasks.push(task);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));

    // Hiển thị lên màn hình
    renderTask(task);

    document.getElementById("taskName").value = "";
}

function renderTask(task) {
    const parent = document.querySelector(`#p${task.priority} .task-list`);

    let div = document.createElement("div");
    div.classList.add("task");
    div.textContent = task.name;

    // Logic chống AI
    if (task.name.length > 10) {
        if (lastDigit % 2 === 0) div.style.color = "red";
        else div.style.color = "blue";
    }

    parent.appendChild(div);
}

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    tasks.forEach(t => renderTask(t));
}
