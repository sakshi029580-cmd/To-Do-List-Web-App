
const form = document.getElementById("Task-form");
const titleInput = document.getElementById("title");
const priorityInput = document.getElementById("priority");
const dateInput = document.getElementById("dueDate");
const taskList = document.getElementById("taskList");

const allBtn = document.getElementById("allBtn");
const activeBtn = document.getElementById("activeBtn");
const completedBtn = document.getElementById("completedBtn");
const activeCount = document.getElementById("activeCount");


const savedTasks = localStorage.getItem("myTasks");

if (savedTasks) {
    taskList.innerHTML = savedTasks;
}


function filterTasks(type) {
    const tasks = taskList.querySelectorAll("li");

    tasks.forEach(function(li) {
        if (type === "all") {
            li.style.display = "flex";
        }
        else if (type === "active") {
            li.style.display = li.classList.contains("completed")
                ? "none" : "flex";
        }
        else if (type === "completed") {
            li.style.display = li.classList.contains("completed")
                ? "flex" : "none";
        }
    });
}

allBtn.addEventListener("click", function() {
    filterTasks("all");
});

activeBtn.addEventListener("click", function() {
    filterTasks("active");
});

completedBtn.addEventListener("click", function() {
    filterTasks("completed");
});


function updateActiveCount() {
    const tasks = taskList.querySelectorAll("li");
    let count = 0;

    tasks.forEach(function(li) {
        if (!li.classList.contains("completed")) {
            count++;
        }
    });

    activeCount.textContent = count;
}


function saveTasks() {
    localStorage.setItem("myTasks", taskList.innerHTML);
}


function attachTaskEvents(li) {

    li.draggable = true;
    li.addEventListener("dragstart", function() {
    li.classList.add("dragging");
});

li.addEventListener("dragend", function() {
    li.classList.remove("dragging");
});
    const checkbox = li.querySelector('input[type="checkbox"]');
    const taskText = li.querySelector("span");
    const buttons = li.querySelectorAll("button");


    checkbox.checked = li.classList.contains("completed");

    
    buttons[0].addEventListener("click", function() {

        const details = taskText.textContent.split(" | ");

        const newTitle = prompt("Enter new task title:", details[0]);

        if (newTitle !== null && newTitle.trim() !== "") {
            details[0] = newTitle.trim();
            taskText.textContent = details.join(" | ");

            saveTasks();
        }
    });


    buttons[1].addEventListener("click", function() {

        li.remove();

        saveTasks();
        updateActiveCount();
    });

    
    checkbox.addEventListener("change", function() {

        li.classList.toggle("completed", checkbox.checked);

        saveTasks();
        updateActiveCount();
    });
}


taskList.querySelectorAll("li").forEach(function(li) {
    attachTaskEvents(li);
});
taskList.addEventListener("dragover", function(e) {
    e.preventDefault();

    const dragging = document.querySelector(".dragging");

    const afterElement = [...taskList.children].find(function(child) {
        return child !== dragging &&
               e.clientY < child.getBoundingClientRect().top +
               child.offsetHeight / 2;
    });

    if (afterElement) {
        taskList.insertBefore(dragging, afterElement);
    } else {
        taskList.appendChild(dragging);
    }
    saveTasks();
});

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = titleInput.value.trim();
    const priority = priorityInput.value;
    const date = dateInput.value;

    if (title === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");
    li.draggable = true;

    li.classList.add(priority.toLowerCase());

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const taskText = document.createElement("span");
    taskText.textContent = title + " | " + priority + " | " + date;

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Edit";

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";

    li.appendChild(checkbox);
    li.appendChild(taskText);
    li.appendChild(editButton);
    li.appendChild(deleteButton);

    taskList.appendChild(li);


    attachTaskEvents(li);

    updateActiveCount();
    saveTasks();

    form.reset();

});
updateActiveCount();
const darkBtn = document.getElementById("darkBtn");

darkBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark");
});