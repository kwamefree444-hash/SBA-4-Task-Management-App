const form = document.querySelector("form");
const taskList = document.getElementById("task-items");
const statusFilter = document.getElementById("filterbystatus");
const categoryFilter = document.getElementById("filterbycategory");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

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

statusFilter.addEventListener("change", renderTasks);
categoryFilter.addEventListener("change", renderTasks);

 function renderTasks() {
    taskList.innerHTML = "";
     const today = new Date().toLocaleDateString("en-CA");

    tasks.forEach(function (task) {
        if (task.deadline < today && task.status !== "completed") {
         task.status = "overdue"; 
        }
        }); 

     localStorage.setItem("tasks", JSON.stringify(tasks));

        const visibleTasks = tasks.filter(function (task) {
            const statusMatches = statusFilter.value === "All" || task.status === statusFilter.value;
            const categoryMatches = categoryFilter.value === "All" || task.category === categoryFilter.value;

            return statusMatches && categoryMatches;
        });

     visibleTasks.forEach(function (task) {
      

        const row = document.createElement("tr");
        const nameCell = document.createElement("td");
        nameCell.textContent = task.name;
        row.appendChild(nameCell);
        const categoryCell = document.createElement("td");
        categoryCell.textContent = task.category;
        row.appendChild(categoryCell);
        const deadlineCell = document.createElement("td");
        deadlineCell.textContent = task.deadline;
        row.appendChild(deadlineCell);
        const statusCell = document.createElement("td");
        const statusSelect = document.createElement("select");
        statusSelect.innerHTML = document.getElementById("status").innerHTML;
        statusSelect.value = task.status;
        statusSelect.addEventListener("change", function () {
            task.status = statusSelect.value;
            renderTasks();
        });
        statusCell.appendChild(statusSelect);
        row.appendChild(statusCell);
        taskList.appendChild(row);

    });
 }

renderTasks();
