const API_URL = "http://localhost:5000/tasks";


// ================= STOPWATCH =================

let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;

function updateDisplay() {

    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;

    document.getElementById("time").innerText =
        `${h}:${m}:${s}`;
}

function stopwatch() {

    seconds++;

    if(seconds == 60) {
        seconds = 0;
        minutes++;
    }

    if(minutes == 60) {
        minutes = 0;
        hours++;
    }

    updateDisplay();
}

function startTimer() {

    if(timer !== null) return;

    timer = setInterval(stopwatch, 1000);
}

function stopTimer() {
    clearInterval(timer);
    timer = null;
}

function resetTimer() {

    stopTimer();

    seconds = 0;
    minutes = 0;
    hours = 0;

    updateDisplay();
}


// ================= TASK MANAGER =================

async function fetchTasks() {

    const response = await fetch(API_URL);

    const tasks = await response.json();

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(task => {

        const li = document.createElement("li");

        li.innerHTML = `
            ${task.task}
            <button onclick="deleteTask('${task._id}')">
                Delete
            </button>
        `;

        taskList.appendChild(li);
    });
}

async function addTask() {

    const input = document.getElementById("taskInput");

    if(input.value.trim() === "") return;

    await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            task: input.value
        })
    });

    input.value = "";

    fetchTasks();
}

async function deleteTask(id) {

    await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    fetchTasks();
}

fetchTasks();