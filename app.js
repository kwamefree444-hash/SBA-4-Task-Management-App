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
    console.log(task);
});

