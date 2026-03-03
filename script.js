function addTask() { const taskInput =
document.getElementById(“taskInput”); const priority =
document.getElementById(“prioritySelect”).value; const taskList =
document.getElementById(“taskList”);

    if (taskInput.value.trim() === "") {
        alert("Please enter a study topic!");
        return;
    }

    const li = document.createElement("li");
    li.innerHTML = `
        <span>${taskInput.value} (${priority})</span>
        <div>
            <button onclick="markCompleted(this)">✔</button>
            <button onclick="deleteTask(this)">✖</button>
        </div>
    `;

    taskList.appendChild(li);
    taskInput.value = "";

}

function markCompleted(button) { const li =
button.parentElement.parentElement; li.classList.toggle(“completed”); }

function deleteTask(button) { const li =
button.parentElement.parentElement; li.remove(); }

function generateSuggestion() { const suggestions = [ “Study 25 minutes
and take a 5-minute break (Pomodoro method).”, “Start with high priority
topics first.”, “Revise yesterday’s topic before learning new content.”,
“Practice 10 questions after completing a chapter.”, “Teach the topic to
someone else for better understanding.” ];

    const randomIndex = Math.floor(Math.random() * suggestions.length);
    document.getElementById("aiSuggestion").innerText = suggestions[randomIndex];

}
