const taskInput = document.querySelector("#taskInput");
const addButton = document.querySelector("#addButton");
const taskList = document.querySelector("#taskList");
const clearAll = document.querySelector("#clearAll");
const taskCounter = document.querySelector("#taskCounter");

const allBtn = document.querySelector("#allBtn");
const activeBtn = document.querySelector("#activeBtn");
const completedBtn = document.querySelector("#completedBtn");

let tasks = [];

loadTasks();

addButton.addEventListener("click", function(){
    
     addTask();
});

taskInput.addEventListener("keydown", function(event){

    if(event.key=== "Enter"){
        
        addTask();
    }
});

clearAll.addEventListener("click", function(){
    taskList.innerHTML = "";

    tasks = [];

    localStorage.setItem("tasks", JSON.stringify(tasks));
    
    updateTaskCounter();
});


allBtn.addEventListener("click", function(){
    filterTasks("all");
});

activeBtn.addEventListener("click", function(){
    filterTasks("active");
});

completedBtn.addEventListener("click", function(){
    filterTasks("completed");
});


function createTaskElement(task, index){

    const li = document.createElement("li");
    li.dataset.id = task.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    if (task.completed) {

        li.classList.add("completed");
    }

    const taskText = document.createElement("span");
    taskText.textContent = task.text;

    li.appendChild(checkbox);
    li.appendChild(taskText);

    checkbox.addEventListener("change", function(event){

        const id = Number(li.dataset.id);

        const task = tasks.find(function(task){
            
            return task.id === id;
        
        });

        task.completed = checkbox.checked;

        li.classList.toggle("completed");

        localStorage.setItem("tasks", JSON.stringify(tasks));
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn"

    deleteButton.addEventListener("click", function(event){
        event.stopPropagation();

        const id = Number(li.dataset.id);

        const index = tasks.findIndex(function(task) {
            return task.id === id;
        });

        tasks.splice(index, 1);

        localStorage.setItem("tasks", JSON.stringify(tasks));

        taskList.removeChild(li);

        updateTaskCounter();
    });

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";

    let editInput;

    editButton.addEventListener("click", function(){

        if(editButton.textContent=== "Edit"){

            editInput = document.createElement("input");
            editInput.value = taskText.textContent;

            taskText.style.display = "none";
            li.insertBefore(editInput, editButton);

            editButton.textContent = "Save";
        }
        else if(editButton.textContent=== "Save"){

            const id = Number(li.dataset.id);

            const task = tasks.find(function(task){
                
                return task.id === id;
            
            });

            task.text = editInput.value;

            localStorage.setItem("tasks", JSON.stringify(tasks));

            taskText.textContent = editInput.value;
            taskText.style.display = "inline";
            
            editInput.remove();

            editButton.textContent = "Edit";
        }
    });

    li.appendChild(deleteButton);
    li.appendChild(editButton);

    return li;

}


function addTask(){

    const userTask = taskInput.value;

      if(userTask.trim()!==""){

        tasks.push({

            id: Date.now(),
            text: userTask,
            completed: false
        });

        localStorage.setItem("tasks", JSON.stringify(tasks));

        const li = createTaskElement(tasks[tasks.length - 1], tasks.length - 1);

        taskList.appendChild(li);
        

        taskInput.value = "";
        taskInput.focus();

        updateTaskCounter();
      }
}

function updateTaskCounter(){
    taskCounter.textContent = "Task: " + taskList.children.length;
}


function filterTasks(type){

    for(let i = 0; i < taskList.children.length; i++){

         const task = taskList.children[i];

         if(type === "all"){

             task.style.display = "block";

         }else if(type === "active"){

            if(task.classList.contains("completed")){

                task.style.display = "none";
            }
            else{
                task.style.display = "block";
            }
         }else if(type === "completed"){

            if(task.classList.contains("completed")){

                task.style.display = "block";
            }
            else {
                task.style.display = "none";
            }
         }
    }
};


function loadTasks() {

    tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    for (let i = 0; i < tasks.length; i++) {

        const li = createTaskElement(tasks[i], i);

        taskList.appendChild(li);
    }

    updateTaskCounter();
}