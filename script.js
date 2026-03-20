const input = document.getElementById("addTask");
const btn = document.getElementById("addBtn");
const list = document.getElementById("taskList");
const error = document.getElementById("errorMsg");


// Add task

btn.addEventListener("click", () => {
    const taskText = input.value.trim();

    if (taskText === "") {
        error.innerHTML = `<small class="text-danger">Please enter a task</small>`;
        return;
    }

    error.innerHTML = "";

    const listElement = document.createElement("li");
    listElement.className = "list-group-item d-flex justify-content-between mb-2 bg-light ps-3";

    listElement.innerHTML = `${input.value}
    <button class="delete-btn btn btn-danger"> Delete</button>`;

    list.appendChild(listElement);
    input.value = "";

    listElement.addEventListener("click", (e) => {
        if (e.target.classList.contains("delete-btn")) {
            e.target.parentElement.remove();
        }
    });



})