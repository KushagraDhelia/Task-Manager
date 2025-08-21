function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskName = taskInput.value.trim();

  if (taskName === "") return;

  const li = document.createElement("li");

  // Task HTML with timer above inputs
  li.innerHTML = `
    <div class="task-header">
      <span>${taskName}</span>
      <button class="delete" onclick="deleteTask(this)">Delete</button>
    </div>
    <div class="timer-display">00:00:00</div>
    <div class="timer-controls">
      <input type="number" placeholder="HH" min="0">
      <input type="number" placeholder="MM" min="0" max="59">
      <input type="number" placeholder="SS" min="0" max="59">
      <button class="start">Start</button>
      <button class="pause">Pause</button>
      <button class="reset">Reset</button>
      <button class="finish">Finish</button>
    </div>
  `;

  const startBtn = li.querySelector(".start");
  const pauseBtn = li.querySelector(".pause");
  const resetBtn = li.querySelector(".reset");
  const finishBtn = li.querySelector(".finish");
  const timerDisplay = li.querySelector(".timer-display");
  const inputs = li.querySelectorAll("input");

  let timer = null;
  let totalSeconds = 0;
  let remaining = 0;

  // Start button
  startBtn.onclick = () => {
    if (timer) return; // already running

    // If first start, calculate total seconds
    if (remaining <= 0) {
      const h = parseInt(inputs[0].value) || 0;
      const m = parseInt(inputs[1].value) || 0;
      const s = parseInt(inputs[2].value) || 0;
      totalSeconds = h * 3600 + m * 60 + s;
      remaining = totalSeconds;
    }
    if (remaining <= 0) return;

    timer = setInterval(() => {
      if (remaining > 0) {
        remaining--;
        timerDisplay.textContent = formatTime(remaining);
      } else {
        clearInterval(timer);
        timer = null;

        if (confirm("Time is up! Do you need extra 5 minutes?")) {
          remaining = 300; // add 5 min buffer
          timer = setInterval(() => {
            if (remaining > 0) {
              remaining--;
              timerDisplay.textContent = formatTime(remaining);
            }
          }, 1000);
        } else {
          moveToCompleted(li);
        }
      }
    }, 1000);
  };

  // Pause button
  pauseBtn.onclick = () => {
    clearInterval(timer);
    timer = null;
  };

  // Reset button
  resetBtn.onclick = () => {
    clearInterval(timer);
    timer = null;
    remaining = totalSeconds;
    timerDisplay.textContent = formatTime(totalSeconds);
  };

  // Finish button (bug fixed)
  finishBtn.onclick = () => {
    clearInterval(timer); // stop timer completely
    timer = null;
    moveToCompleted(li);
  };

  // Append to pending tasks
  document.getElementById("pendingTasks").appendChild(li);
  taskInput.value = "";
}

// Move task to completed
function moveToCompleted(taskElement) {
  // Remove controls
  const controls = taskElement.querySelector(".timer-controls");
  if (controls) controls.remove();

  // Append to completed
  document.getElementById("completedTasks").appendChild(taskElement);
}

// Delete task
function deleteTask(button) {
  button.closest("li").remove();
}

// Format seconds to HH:MM:SS
function formatTime(sec) {
  const h = String(Math.floor(sec / 3600)).padStart(2, '0');
  const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}
