// Select elements

let taskInput = document.getElementById("taskInput");

let addBtn = document.getElementById("addBtn");

let taskList = document.getElementById("taskList");


// When Add button is clicked

addBtn.addEventListener("click", function(){

    // Get text from input box

    let taskText = taskInput.value;

    // Don't add empty task

    if(taskText === ""){
        alert("Please enter a task");
        return;
    }

    // Create a new list item

    let li = document.createElement("li");

    li.textContent = taskText;

    // Create delete button

    let deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Delete";

    deleteBtn.classList.add("deleteBtn");

    // Delete task when button is clicked

    deleteBtn.addEventListener("click", function(){

        li.remove();

    });

    // Add button inside list item

    li.appendChild(deleteBtn);

    // Add list item to UL

    taskList.appendChild(li);

    // Clear input box

    taskInput.value = "";

});