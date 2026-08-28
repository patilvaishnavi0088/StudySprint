
const form = document.querySelector(".add-task form");
const taskList = document.querySelector(".task-list");
const timerDisplay = document.querySelector(".timer-display");
let timeLeft = 25 * 60;
let timer=null;
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timerDisplay.textContent =
        minutes + ":" + seconds.toString().padStart(2, "0");
}
const startButton = document.querySelector(".timer-buttons button:nth-child(1)");
startButton.addEventListener("click", function() {
      if (timer !== null && timer !== undefined) {
        return;
    }

    timer = setInterval(function() {
        if (timeLeft > 0) {
            timeLeft--;
            updateTimerDisplay();
        } else {
    clearInterval(timer);
    timer = null;
    timerDisplay.textContent = "Time's up!";
}
    }, 1000);
});
const pauseButton = document.querySelector(".timer-buttons button:nth-child(2)");

pauseButton.addEventListener("click", function() {
    clearInterval(timer);
    timer = null;
});
const resetButton = document.querySelector(".timer-buttons button:nth-child(3)");

resetButton.addEventListener("click", function() {
    clearInterval(timer);
    timer = null;
    timeLeft = 25 * 60;
    updateTimerDisplay();
});


    form.addEventListener("submit", function(event) {
    event.preventDefault();

    const subject = document.getElementById("subject").value;
    const task = document.getElementById("task").value;
    const dateInput = document.getElementById("due-date").value;
const date = dateInput
    ? new Date(dateInput).toLocaleDateString("en-GB")
    : "";
    const priority = document.getElementById("priority").value;

    if (subject.trim() === "" || task.trim() === "") {
        alert("Please enter a subject and task.");
        return;
    }
    

    const newTaskData = {
    subject: subject,
    task: task,
    date: date,
    priority: priority,
    completed: false
};

tasks.push(newTaskData);
localStorage.setItem("tasks", JSON.stringify(tasks));

   const newTask = document.createElement("div");
newTask.classList.add("task-card");



newTask.innerHTML = `
    <h3>${subject}</h3>
    <p>${task}</p>
    <p>Due: ${date}</p>
    <p>Priority: ${priority}</p>

    <button>Complete</button>
    <button>Delete</button>
`;

taskList.appendChild(newTask);
updateTaskCount();

form.reset();
});


taskList.addEventListener("click", function(event) {

    if (event.target.textContent === "Delete") {
    const taskCard = event.target.parentElement;

    const subject = taskCard.querySelector("h3").textContent;
    const taskText = taskCard.querySelectorAll("p")[0].textContent;

    tasks = tasks.filter(function(savedTask) {
        return !(savedTask.subject === subject &&
                 savedTask.task === taskText);
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));

    taskCard.remove();
    updateTaskCount();
}

    if (event.target.textContent === "Complete") {
    event.target.parentElement.classList.toggle("completed");

    const taskCards = Array.from(taskList.querySelectorAll(".task-card"));
    const index = taskCards.indexOf(event.target.parentElement);

    if (index !== -1 && tasks[index]) {
        tasks[index].completed =
            event.target.parentElement.classList.contains("completed");

        localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    updateTaskCount();
}

});
function updateTaskCount() {
    const taskCards = taskList.querySelectorAll(".task-card");
    const completed = taskList.querySelectorAll(".task-card.completed");

    document.getElementById("totalTask").textContent = taskCards.length;
    document.getElementById("completedTask").textContent = completed.length;
    document.getElementById("pendingTask").textContent =
        taskCards.length - completed.length;
}
tasks.forEach(function(savedTask) {
    const newTask = document.createElement("div");
    newTask.classList.add("task-card");

if (savedTask.completed) {
    newTask.classList.add("completed");
}

    newTask.innerHTML = `
        <h3>${savedTask.subject}</h3>
        <p>${savedTask.task}</p>
        <p>Due: ${savedTask.date}</p>
        <p>Priority: ${savedTask.priority}</p>

        <button>Complete</button>
        <button>Delete</button>
    `;

    taskList.appendChild(newTask);
});
updateTaskCount();