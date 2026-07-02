// ==============================
// TaskMaster - Part 1
// Variables & Local Storage
// ==============================

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const priority = document.getElementById("priority");
const category = document.getElementById("category");
const dueDate = document.getElementById("dueDate");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const remainingTasks = document.getElementById("remainingTasks");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

const searchTask = document.getElementById("searchTask");

const emptyState = document.getElementById("emptyState");

const toast = document.getElementById("toast");

const clearCompleted = document.getElementById("clearCompleted");
const deleteAll = document.getElementById("deleteAll");

const filterButtons = document.querySelectorAll(".filter-btn");

const themeToggle = document.getElementById("themeToggle");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";


// ==============================
// Save Tasks
// ==============================

function saveTasks(){

    localStorage.setItem("tasks",JSON.stringify(tasks));

}


// ==============================
// Toast Message
// ==============================

function showToast(message){

    toast.innerText = message;

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },2000);

}


// ==============================
// Add Task
// ==============================

function addTask(){

    const text = taskInput.value.trim();

    if(text===""){

        alert("Please enter a task.");

        return;

    }

    const task={

        id:Date.now(),

        text:text,

        priority:priority.value,

        category:category.value,

        dueDate:dueDate.value,

        completed:false

    };

    tasks.push(task);

    saveTasks();

    renderTasks();

    showToast("Task Added Successfully");

    taskInput.value="";

    dueDate.value="";

}


// ==============================
// Button Events
// ==============================

addBtn.addEventListener("click",addTask);

taskInput.addEventListener("keypress",function(e){

    if(e.key==="Enter"){

        addTask();

    }

});


// ==============================
// Render Tasks
// ==============================

function renderTasks(){

    taskList.innerHTML="";

    let filtered=[...tasks];

    // Search

    const search=searchTask.value.toLowerCase();

    if(search!==""){

        filtered=filtered.filter(task=>

            task.text.toLowerCase().includes(search)

        );

    }

    // Filter

    if(currentFilter==="active"){

        filtered=filtered.filter(task=>!task.completed);

    }

    if(currentFilter==="completed"){

        filtered=filtered.filter(task=>task.completed);

    }

    if(filtered.length===0){

        emptyState.style.display="block";

    }

    else{

        emptyState.style.display="none";

    }

    filtered.forEach(task=>{

        const li=document.createElement("li");



        // Left

        const left=document.createElement("div");

        left.className="task-left";



        // Checkbox

        const check=document.createElement("input");

        check.type="checkbox";

        check.checked=task.completed;



        // Info

        const info=document.createElement("div");

        info.className="task-info";



        // Title

        const title=document.createElement("div");

        title.className="task-title";

        title.innerText=task.text;

        if(task.completed){

            title.classList.add("completed");

        }



        // Meta

        const meta=document.createElement("div");

        meta.className="task-meta";



        // Priority Badge

        const p=document.createElement("span");

        p.className="priority "+task.priority.toLowerCase();

        p.innerText=task.priority;



        // Category Badge

        const c=document.createElement("span");

        c.className="category";

        c.innerText=task.category;



        meta.appendChild(p);

        meta.appendChild(c);



        // Due Date

        if(task.dueDate!=""){

            const d=document.createElement("span");

            d.className="due-date";

            d.innerText="📅 "+task.dueDate;

            meta.appendChild(d);

        }

        info.appendChild(title);

        info.appendChild(meta);

        left.appendChild(check);

        left.appendChild(info);
        // ==========================
        // Task Buttons
        // ==========================

        const buttons = document.createElement("div");
        buttons.className = "task-buttons";

        // Edit Button
        const editBtn = document.createElement("button");
        editBtn.className = "edit-btn";
        editBtn.innerHTML = '<i class="fa-solid fa-pen"></i>';

        editBtn.addEventListener("click", () => {

            const updated = prompt("Edit your task:", task.text);

            if (updated !== null && updated.trim() !== "") {

                task.text = updated.trim();

                saveTasks();

                renderTasks();

                showToast("Task Updated");

            }

        });

        // Delete Button
        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';

        deleteBtn.addEventListener("click", () => {

            tasks = tasks.filter(t => t.id !== task.id);

            saveTasks();

            renderTasks();

            showToast("Task Deleted");

        });

        // Checkbox Event
        check.addEventListener("change", () => {

            task.completed = check.checked;

            saveTasks();

            renderTasks();

            if(task.completed){

                showToast("Task Completed");

            }else{

                showToast("Task Marked Active");

            }

        });

        buttons.appendChild(editBtn);
        buttons.appendChild(deleteBtn);

        li.appendChild(left);
        li.appendChild(buttons);

        taskList.appendChild(li);

    });

    updateStats();

}


// ==========================
// Update Statistics
// ==========================

function updateStats(){

    const total = tasks.length;

    const completed = tasks.filter(task => task.completed).length;

    const remaining = total - completed;

    totalTasks.innerText = total;

    completedTasks.innerText = completed;

    remainingTasks.innerText = remaining;

    let percent = 0;

    if(total > 0){

        percent = Math.round((completed / total) * 100);

    }

    progressFill.style.width = percent + "%";

    progressText.innerText = percent + "%";

}


// ==========================
// Search Functionality
// ==========================

searchTask.addEventListener("input", () => {

    renderTasks();

});


// ==========================
// Filter Buttons
// ==========================

filterButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        filterButtons.forEach(btn=>{

            btn.classList.remove("active");

        });

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        renderTasks();

    });

});
// ==========================
// Dark Mode
// ==========================

if(localStorage.getItem("theme")==="dark"){

    document.body.classList.add("dark");

    themeToggle.innerHTML='<i class="fa-solid fa-sun"></i>';

}

themeToggle.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        localStorage.setItem("theme","dark");

        themeToggle.innerHTML='<i class="fa-solid fa-sun"></i>';

    }

    else{

        localStorage.setItem("theme","light");

        themeToggle.innerHTML='<i class="fa-solid fa-moon"></i>';

    }

});


// ==========================
// Clear Completed Tasks
// ==========================

clearCompleted.addEventListener("click",()=>{

    const completed=tasks.filter(task=>task.completed);

    if(completed.length===0){

        showToast("No Completed Tasks");

        return;

    }

    tasks=tasks.filter(task=>!task.completed);

    saveTasks();

    renderTasks();

    show