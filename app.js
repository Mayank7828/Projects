const taskInput = document.getElementById("taskInput");
const addButton = document.querySelector(".add-btn");
const taskList = document.getElementById("taskList");

function addTask() {
    const task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    
    const li = document.createElement("li");

    
    const taskText = document.createElement("span");
    taskText.textContent = task;

    
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

 
    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

   
    li.appendChild(taskText);
    li.appendChild(deleteBtn);

   
    taskList.appendChild(li);

  
    taskInput.value = "";
    taskInput.focus();
}


addButton.addEventListener("click", addTask);


taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});