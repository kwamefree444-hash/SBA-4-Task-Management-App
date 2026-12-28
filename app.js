const form = document.querySelector("form");
const taskList = document.getElementById("task-items");

let tasks =  [];

form.addEventListener("submit", function (event) {
    event.preventDefault()
    console.log("The Form Was Submitted!")
    
    const task = {
        name: document.getElementById("taskname").value,
    category: document.getElementById("category").value,
    deadline: document.getElementById("deadline").value,
    status: document.getElementById("status").value,
    };
    tasks.push(task);
    renderTasks();
    form.reset();
    console.log(task);
});

 function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach(function (task) {
        const row = document.createElement("tr");
        const nameCell = document.createElement("td");
        nameCell.textContent = task.name;
        row.appendChild(nameCell);
        taskList.appendChild(row);

    });
 }
