const form = document.querySelector("form");
const taskList = document.getElementById("task-items");

let tasks =  [];

form.addEventListener("submit", function (event) {
    event.preventDefault()
    console.log("The Form Was Submitted!")
})