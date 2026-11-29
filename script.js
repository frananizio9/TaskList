const taskList = document.querySelector('.task-list');
const filterButtons = document.querySelectorAll('.task-filters button[data-filter]');
let currentFilter = 'all';

function updateTask(task) {
    const checkbox = task.querySelector('.task-content input[type="checkbox"]');
    const status = task.querySelector('.task-status');

    if (!checkbox || !status) return;

    const completed = checkbox.checked;
    task.classList.toggle('completed', completed);
    const statusText = completed ? 'Concluída' : 'Pendente';
    if (status.textContent !== statusText) status.textContent = statusText;
    task.hidden = currentFilter === 'completed' ? !completed :
        currentFilter === 'pending' ? completed : false;
}

function updateTasks() {
    taskList.querySelectorAll('.task-item').forEach(updateTask);
}

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        currentFilter = button.dataset.filter;
        filterButtons.forEach((filterButton) => {
            filterButton.setAttribute('aria-pressed', String(filterButton === button));
        });
        updateTasks();
    });
});

taskList.addEventListener('change', (event) => {
    if (!event.target.matches('.task-content input[type="checkbox"]')) return;
    const task = event.target.closest('.task-item');
    if (task && taskList.contains(task)) updateTask(task);
});

// Aplica o filtro ativo a tarefas que forem adicionadas pelo cadastro.
new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
            if (node.nodeType !== Node.ELEMENT_NODE) return;
            if (node.matches('.task-item')) updateTask(node);
            node.querySelectorAll('.task-item').forEach(updateTask);
        });
    });
}).observe(taskList, { childList: true, subtree: true });

updateTasks();
