document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');
    const taskCount = document.getElementById('taskCount');
    const alertContainer = document.getElementById('alert-container');

    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    function updateLocalStorage() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    function renderTasks() {
        taskList.innerHTML = '';
        tasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.className = 'list-group-item d-flex justify-content-between align-items-center';

            const taskText = document.createElement('span');
            taskText.textContent = task.text;
            if (task.completed) {
                taskText.classList.add('text-decoration-line-through');
            }

            const btnGroup = document.createElement('div');
            
            const completeBtn = document.createElement('button');
            completeBtn.className = 'btn btn-success btn-sm me-2';
            completeBtn.textContent = task.completed ? 'Undo' : 'Complete';
            completeBtn.addEventListener('click', () => toggleComplete(index));

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'btn btn-danger btn-sm';
            deleteBtn.textContent = 'Delete';
            deleteBtn.addEventListener('click', () => deleteTask(index));

            btnGroup.appendChild(completeBtn);
            btnGroup.appendChild(deleteBtn);

            li.appendChild(taskText);
            li.appendChild(btnGroup);

            taskList.appendChild(li);
        });

        taskCount.textContent = tasks.length;
    }

    function addTask() {
        const taskValue = taskInput.value.trim();
        if (taskValue === '') {
            showAlert('Task cannot be empty!', 'danger');
            return;
        }

        tasks.push({ text: taskValue, completed: false });
        updateLocalStorage();
        renderTasks();
        taskInput.value = '';
        showAlert('Task added successfully!', 'success');
    }

    function deleteTask(index) {
        tasks.splice(index, 1);
        updateLocalStorage();
        renderTasks();
        showAlert('Task deleted successfully!', 'success');
    }

    function toggleComplete(index) {
        tasks[index].completed = !tasks[index].completed;
        updateLocalStorage();
        renderTasks();
        showAlert('Task updated!', 'success');
    }

    function showAlert(message, type) {
        // Clear previous alerts
        alertContainer.innerHTML = '';

        const alert = document.createElement('div');
        alert.className = `alert alert-${type} alert-dismissible fade show`;
        alert.role = 'alert';
        alert.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        `;
        alertContainer.appendChild(alert);

        // Auto-dismiss after 2 seconds
        setTimeout(() => {
            if (alert) {
                alert.remove();
            }
        }, 2000);
    }

    addTaskBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTask();
    });

    renderTasks(); // Initial render from localStorage
});
