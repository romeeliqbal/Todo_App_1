const taskInput = document.getElementById("taskInput");
const priorityInput = document.getElementById("priority");
const dueDateInput = document.getElementById("dueDate");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    const text = taskInput.value.trim();

    if (!text) {
        alert("Please enter a task");
        return;
    }

    tasks.push({
        text,
        priority: priorityInput.value,
        dueDate: dueDateInput.value,
        completed: false
    });

    taskInput.value = "";
    dueDateInput.value = "";

    saveTasks();
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

function editTask(index) {
    const newText = prompt("Edit Task", tasks[index].text);

    if (newText && newText.trim()) {
        tasks[index].text = newText.trim();
        saveTasks();
        renderTasks();
    }
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function clearCompleted() {
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    renderTasks();
}

function setFilter(filter) {
    currentFilter = filter;
    renderTasks();
}

function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;

    document.getElementById("total").textContent = total;
    document.getElementById("completed").textContent = completed;
    document.getElementById("pending").textContent =
        total - completed;

    const percentage =
        total === 0 ? 0 : (completed / total) * 100;

    document.getElementById("progressBar").style.width =
        percentage + "%";
}

function renderTasks() {

    const search =
        document.getElementById("search")
        .value
        .toLowerCase();

    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(task => {

        const matchesSearch =
            task.text.toLowerCase().includes(search);

        const matchesFilter =
            currentFilter === "all" ||
            (currentFilter === "active" && !task.completed) ||
            (currentFilter === "completed" && task.completed);

        return matchesSearch && matchesFilter;
    });

    filteredTasks.forEach(task => {

        const actualIndex = tasks.indexOf(task);

        const div = document.createElement("div");

        div.className = `task ${task.priority}`;

        div.innerHTML = `
            <div class="task-info">
                <input
                    type="checkbox"
                    ${task.completed ? "checked" : ""}
                    onchange="toggleTask(${actualIndex})">

                <div>
                    <h3 class="${task.completed ? "completed" : ""}">
                        ${task.text}
                    </h3>

                    <small>
                        Priority: ${task.priority.toUpperCase()}
                        |
                        Due: ${task.dueDate || "No Date"}
                    </small>
                </div>
            </div>

            <div class="actions">
                <button
                    class="edit"
                    onclick="editTask(${actualIndex})">
                    Edit
                </button>

                <button
                    class="delete"
                    onclick="deleteTask(${actualIndex})">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(div);
    });

    updateStats();
}

taskInput.addEventListener("keypress", e => {
    if (e.key === "Enter") {
        addTask();
    }
});

renderTasks();