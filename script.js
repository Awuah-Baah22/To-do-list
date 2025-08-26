// state reference 
// This array will hold all our task objects
let tasks = [];

// dom reference
// Get references to the key HTML elements we need to work with
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('new-task-input');
const tasksContainer = document.getElementById('tasks-container');
const emptyState = document.getElementById('empty-state');

// main functions
// Function to create the HTML for a single task and add it to the list
function renderTasks() {
    // First, clear the container
    tasksContainer.innerHTML = '';

    // Check if the list is empty to show a message
    if (tasks.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    } else {
        emptyState.classList.add('hidden');
    }

    // Loop through the tasks array and create HTML for each one
    tasks.forEach((task, index) => {
        const taskElement = document.createElement('div');
        taskElement.className = `flex items-center justify-between p-3 bg-gray-50 rounded-lg border ${task.completed ? 'opacity-60' : ''}`;
        taskElement.innerHTML = `
            <div class="flex items-center">
                <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleComplete(${index})" class="mr-3">
                <span class="${task.completed ? 'line-through text-gray-400' : 'text-gray-800'}">${task.text}</span>
            </div>
            <button onclick="deleteTask(${index})" class="text-red-500 hover:text-red-700">
                ✕
            </button>
        `;
        tasksContainer.appendChild(taskElement);
    });
}

// Function to create a new task
function addTask(event) {
    event.preventDefault(); // Stop the form from refreshing the page
    const taskText = taskInput.value.trim();

    if (taskText) {
        // Add the new task to our array (as an object)
        tasks.push({ text: taskText, completed: false });
        taskInput.value = ''; // Clear the input field
        saveTasksToStorage(); // Save the updated array to localStorage
        renderTasks(); // Re-render the list on the page
    }
}

// Function to mark a task as complete/incomplete
function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasksToStorage();
    renderTasks();
}

// Function to delete a task
function deleteTask(index) {
    tasks.splice(index, 1); // Remove 1 item at the given index
    saveTasksToStorage();
    renderTasks();
}

// persistence with localstorage
// Save the tasks array to the browser's storage
function saveTasksToStorage() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Load tasks from the browser's storage when the page loads
function loadTasksFromStorage() {
    const storedTasks = localStorage.getItem('tasks');
    if (storedTasks) {
        tasks = JSON.parse(storedTasks);
    }
    renderTasks();
}

// Even listeners and initialisation
// Set up the form submit handler
taskForm.addEventListener('submit', addTask);

// Load any saved tasks when the page first loads
loadTasksFromStorage();