//===============================
// Select Elements
//===============================

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

const themeBtn = document.getElementById("themeBtn");
const liveTime = document.getElementById("liveTime");

//===============================
// Task Variables
//===============================

let total = 0;
let completed = 0;

//===============================
// Live Clock
//===============================

function updateClock(){

    const now = new Date();

    liveTime.innerHTML = now.toLocaleTimeString();

}

setInterval(updateClock,1000);

updateClock();

//===============================
// Dark Mode
//===============================

themeBtn.onclick = function(){

    document.body.classList.toggle("dark-mode");

};

//===============================
// Update Dashboard
//===============================

function updateDashboard(){

    totalTasks.innerHTML = total;

    completedTasks.innerHTML = completed;

    pendingTasks.innerHTML = total - completed;

}

//===============================
// Add Task
//===============================

taskForm.addEventListener("submit",function(e){

    e.preventDefault();

    const task = taskInput.value.trim();

    if(task==""){

        return;

    }

    if(document.querySelector(".empty")){

        document.querySelector(".empty").remove();

    }

    const div = document.createElement("div");

    div.className = "task-item";

    div.innerHTML = `

        <h3>${task}</h3>

        <p>Status : Pending</p>

        <div class="task-buttons">

            <button class="complete-btn">

                Complete

            </button>

            <button class="edit-btn">

                Edit

            </button>

            <button class="delete-btn">

                Delete

            </button>

        </div>

    `;

    taskList.appendChild(div);

    total++;

    updateDashboard();

    taskInput.value="";

});
//===============================
// Task Buttons
//===============================

taskList.addEventListener("click", function(e){

    const taskCard = e.target.closest(".task-item");

    if(!taskCard){

        return;

    }

    //===========================
    // Complete Task
    //===========================

    if(e.target.classList.contains("complete-btn")){

        const status = taskCard.querySelector("p");

        if(status.innerHTML=="Status : Pending"){

            status.innerHTML="Status : Completed";

            taskCard.querySelector(".complete-btn").innerHTML="Completed";

            taskCard.querySelector(".complete-btn").disabled=true;

            completed++;

            updateDashboard();

        }

    }

    //===========================
    // Delete Task
    //===========================

    if(e.target.classList.contains("delete-btn")){

        if(confirm("Are you sure you want to delete this task?")){

            const status = taskCard.querySelector("p").innerHTML;

            if(status=="Status : Completed"){

                completed--;

            }

            total--;

            updateDashboard();

            taskCard.remove();

            if(total==0){

                taskList.innerHTML=`

                <div class="empty">

                    <img src="images/empty.png" alt="Empty">

                    <p>

                        No Tasks Available

                    </p>

                </div>

                `;

            }

        }

    }

    //===========================
    // Edit Task
    //===========================

    if(e.target.classList.contains("edit-btn")){

        const title = taskCard.querySelector("h3");

        const newTask = prompt("Edit Task",title.innerHTML);

        if(newTask!=null && newTask.trim()!=""){

            title.innerHTML=newTask;

        }

    }

});
//===============================
// Live Search
//===============================

searchInput.addEventListener("keyup", function(){

    const searchValue = searchInput.value.toLowerCase();

    const tasks = document.querySelectorAll(".task-item");

    tasks.forEach(function(task){

        const title = task.querySelector("h3").innerHTML.toLowerCase();

        if(title.includes(searchValue)){

            task.style.display = "block";

        }else{

            task.style.display = "none";

        }

    });

});

//===============================
// Enter Key Focus
//===============================

taskInput.focus();

//===============================
// Clear Search
//===============================

searchInput.addEventListener("search",function(){

    const tasks = document.querySelectorAll(".task-item");

    tasks.forEach(function(task){

        task.style.display="block";

    });

});

//===============================
// Welcome Message
//===============================

console.log("Welcome to TaskFlow");