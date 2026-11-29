const taskForm = document.querySelector('.task-form');
const taskInput = document.querySelector('#new-task');
const taskList = document.querySelector('.task-list');
let nextTaskId = 0;

taskForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const title = taskInput.value.trim();
    if (!title) return;

    const item = document.createElement('li');
    item.className = 'task-item';
    const content = document.createElement('div');
    content.className = 'task-content';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id = `task-added-${++nextTaskId}`;

    const label = document.createElement('label');
    label.htmlFor = checkbox.id;
    label.textContent = title;

    const badge = document.createElement('span');
    badge.className = 'task-status';
    badge.textContent = 'Pendente';

    content.append(checkbox, label);
    item.append(content, badge);
    taskList.append(item);
    taskForm.reset();
    taskInput.focus();
    document.dispatchEvent(new Event('task:added'));
});
