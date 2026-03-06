let tasks = [
    "Học JavaScript",
    "Làm bài tập",
    "Đi bơi",
];

function renderTasks() {
    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";
    tasks.forEach(task => {
        taskList.innerHTML += `<li>${task}</li>`;
    });
}

function addTask(){
    let input = document.getElementById("taskInput");
    let value = input.value.trim();
    if(value === ""){
        alert("Vui lòng nhập tên công việc!!!");
        return;
    }
    tasks.push(value);
    renderTasks();
    input.value = "";
}
document.getElementById("btdAdd").addEventListener("click", addTask);
renderTasks();