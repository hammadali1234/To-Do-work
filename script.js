let tasks = [];
let editIndex = null;

window.onload = function() {
    loadFromStorage();
};

const taskInput = document.getElementById('taskInput');
const mainBtn = document.getElementById('mainBtn');
const taskList = document.getElementById('taskList');

function handleTask() {
    const value = taskInput.value.trim();
    if (value === "") return;

    if (editIndex !== null) {
        tasks[editIndex] = value;
        editIndex = null;
        mainBtn.innerText = "Add a task";
    } else {
        tasks.push(value);
    }

    taskInput.value = "";
    saveToStorage(); 
    renderTasks();   
}

function editTask(index) {
    taskInput.value = tasks[index]; 
    editIndex = index; 
    mainBtn.innerText = "Update"; 
    taskInput.focus();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveToStorage(); 
    renderTasks();
}

function saveToStorage() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

function loadFromStorage() {
    const storedTasks = localStorage.getItem("myTasks");
    if (storedTasks) {
        tasks = JSON.parse(storedTasks);
        renderTasks();
    }
}

function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = "task-item";
        li.innerHTML = `
            ${task} 
            <button onclick="editTask(${index})">Edit</button>
            <button onclick="deleteTask(${index})">Delete</button>
        `;
        taskList.appendChild(li);
    });
}