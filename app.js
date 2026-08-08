let tasks = [];

// DOM Elements
const taskForm = document.getElementById('task-form');
const titleInput = document.getElementById('task-title');
const descInput = document.getElementById('task-desc');
const priorityInput = document.getElementById('task-priority');
const categoryInput = document.getElementById('task-category');
const deadlineInput = document.getElementById('task-deadline');

const taskList = document.getElementById('task-list');
const searchInput = document.getElementById('search-input');

const totalCountEl = document.getElementById('total-count');
const completedCountEl = document.getElementById('completed-count');
const pendingCountEl = document.getElementById('pending-count');

// Add Task Event Listener
taskForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const newTask = {
        id: Date.now(),
        title: titleInput.value.trim(),
        description: descInput.value.trim() || 'No description',
        priority: priorityInput.value,
        category: categoryInput.value,
        deadline: deadlineInput.value || 'No deadline',
        completed: false
    };

    tasks.push(newTask);
    taskForm.reset();
    renderTasks();
});

// Render Tasks
function renderTasks(filterText = '') {
    taskList.innerHTML = '';

    const filteredTasks = tasks.filter(task => 
        task.title.toLowerCase().includes(filterText.toLowerCase())
    );

    filteredTasks.forEach(task => {
        const taskCard = document.createElement('div');
        taskCard.className = `task-item ${task.completed ? 'completed' : ''}`;

        taskCard.innerHTML = `
            <h3>${task.title}</h3>
            <div class="task-details">
                <p>${task.description}</p>
                <p><strong>Priority:</strong> ${task.priority}</p>
                <p><strong>Category:</strong> ${task.category}</p>
                <p><strong>Deadline:</strong> ${task.deadline}</p>
                <p><strong>Status:</strong> ${task.completed ? 'Completed' : 'Pending'}</p>
            </div>
            <div class="action-btns">
                <button class="btn btn-complete ${task.completed ? 'done' : ''}" onclick="toggleComplete(${task.id})">
                    ${task.completed ? 'Completed' : 'Complete'}
                </button>
                <button class="btn btn-delete" onclick="deleteTask(${task.id})">Delete</button>
            </div>
        `;

        taskList.appendChild(taskCard);
    });

    updateStats();
}

// Toggle Complete Status
function toggleComplete(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return { ...task, completed: !task.completed };
        }
        return task;
    });
    renderTasks(searchInput.value);
}

// Delete Task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks(searchInput.value);
}

// Update Dashboard Statistics
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;

    totalCountEl.textContent = total;
    completedCountEl.textContent = completed;
    pendingCountEl.textContent = pending;
}

// Search Feature
searchInput.addEventListener('input', function (e) {
    renderTasks(e.target.value);
});