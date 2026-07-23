const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

renderTodo();

addBtn.addEventListener("click", addTodo);

function addTodo() {
    let task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push({
        text: task,
        completed: false
    });

    taskInput.value = "";
    saveData();
    renderTodo();
}

function renderTodo() {
    taskList.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {
        createTodoItem(tasks[i], i);
    }
}

function createTodoItem(task, index) {
    let li = document.createElement("li");

    if (task.completed) {
        li.classList.add("completed");
    }






    let check = document.createElement("input");
    check.type = "checkbox";
    check.checked = task.completed;

    check.addEventListener("change", function () {
        tasks[index].completed = check.checked;
        saveData();
        renderTodo();
    });

    let span = document.createElement("span");
    span.textContent = task.text;

    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";

    editBtn.addEventListener("click", function () {
        let newTask = prompt("Edit Task", tasks[index].text);

        if (newTask !== null && newTask.trim() !== "") {
            tasks[index].text = newTask.trim();
            saveData();
            renderTodo();
        }
    });

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", function () {
        tasks.splice(index, 1);
        saveData();
        renderTodo();
    });

    li.appendChild(check);
    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
}

function saveData() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}