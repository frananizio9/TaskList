const taskForm = document.querySelector('.task-form');
const taskInput = document.querySelector('#new-task');
const taskItems = document.querySelector('.task-list');
const storageKey = 'task-list-equipe.tasks.v1';
let tasks = loadTasks();

function loadTasks() {
    try {
        const saved = JSON.parse(localStorage.getItem(storageKey));
        if (!Array.isArray(saved)) return [];

        const ids = new Set();
        const valid = [];
        for (const task of saved) {
            if (!task || typeof task.title !== 'string' || !task.title.trim() ||
                typeof task.completed !== 'boolean') continue;
            if (typeof task.id !== 'string' && !Number.isSafeInteger(task.id)) continue;
            const id = String(task.id);
            if (!id.trim() || ids.has(id)) continue;
            ids.add(id);
            valid.push({ id, title: task.title, completed: task.completed });
        }
        return valid;
    } catch {
        return [];
    }
}

function saveTasks() {
    try {
        localStorage.setItem(storageKey, JSON.stringify(tasks));
    } catch (error) {
        console.warn('Não foi possível salvar as tarefas neste navegador.', error);
    }
}

function createTaskItem(task) {
    const item = document.createElement('li');
    item.className = 'task-item';
    item.classList.toggle('completed', task.completed);
    const content = document.createElement('div');
    content.className = 'task-content';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id = `task-checkbox-${task.id}`;
    checkbox.checked = task.completed;

    const label = document.createElement('label');
    label.htmlFor = checkbox.id;
    label.textContent = task.title;

    const badge = document.createElement('span');
    badge.className = 'task-status';
    badge.textContent = task.completed ? 'Concluída' : 'Pendente';

    checkbox.addEventListener('change', () => {
        task.completed = checkbox.checked;
        item.classList.toggle('completed', task.completed);
        badge.textContent = task.completed ? 'Concluída' : 'Pendente';
        saveTasks();
    });

    const removeButton = document.createElement('button');
    removeButton.type = 'button';
    removeButton.className = 'task-remove';
    removeButton.textContent = 'Excluir';
    removeButton.setAttribute('aria-label', `Excluir tarefa: ${task.title}`);
    removeButton.addEventListener('click', () => {
        tasks = tasks.filter(entry => entry.id !== task.id);
        saveTasks();
        item.remove();
        taskInput.focus();
    });

    content.append(checkbox, label);
    item.append(content, badge, removeButton);
    return item;
}

function renderTasks() {
    taskItems.replaceChildren(...tasks.map(createTaskItem));
}

taskForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const title = taskInput.value.trim();
    if (!title) return;

    const id = crypto.getRandomValues(new Uint32Array(4)).join('-');
    const task = { id, title, completed: false };
    tasks.push(task);
    saveTasks();
    taskItems.append(createTaskItem(task));
    taskForm.reset();
    taskInput.focus();
    document.dispatchEvent(new Event('task:added'));
});

window.addEventListener('storage', (event) => {
    if (event.key === storageKey || event.key === null) {
        tasks = loadTasks();
        renderTasks();
    }
});

renderTasks();
