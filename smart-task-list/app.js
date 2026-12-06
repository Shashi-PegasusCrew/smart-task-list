const STORAGE_KEY = 'practice-tasks';

const form = document.getElementById('form');
const input = document.getElementById('text');
const list = document.getElementById('list');
const message = document.getElementById('message');
const taskCount = document.getElementById('task-count');
const emptyState = document.getElementById('empty-state');

let tasks = loadTasks();
let messageTimerId = null;

/**
 * Load saved tasks from localStorage, keeping only valid strings.
 */
function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (Array.isArray(saved)) {
      return saved.filter((item) => typeof item === 'string');
    }
  } catch {
    // Fall back to an empty list if stored data is malformed.
  }
  return [];
}

/**
 * Persist the current tasks array to localStorage.
 */
function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

/**
 * Display a temporary status message below the task form.
 */
function showMessage(text, type) {
  clearTimeout(messageTimerId);
  message.textContent = text;
  message.className = `status-message is-${type}`;

  messageTimerId = setTimeout(() => {
    message.textContent = '';
    message.className = 'status-message';
  }, 3000);
}

/**
 * Remove a task by index, save changes, and re-render the list.
 */
function deleteTask(index) {
  tasks.splice(index, 1);
  save();
  render();
  showMessage('Task removed.', 'info');
}

/**
 * Render the task list, total task counter, and empty state.
 */
function render() {
  list.replaceChildren();

  const count = tasks.length;
  taskCount.textContent = `${count} ${count === 1 ? 'task' : 'tasks'}`;
  emptyState.hidden = count > 0;

  tasks.forEach((text, index) => {
    const row = document.createElement('li');
    row.className = 'task-item';

    const label = document.createElement('span');
    label.className = 'task-text';
    label.textContent = text;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn-delete';
    button.textContent = 'Delete';
    button.setAttribute('aria-label', `Delete task: ${text}`);
    button.addEventListener('click', () => {
      deleteTask(index);
    });

    row.append(label, button);
    list.append(row);
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) {
    showMessage('Please enter a task before adding.', 'error');
    input.focus();
    return;
  }

  tasks.push(text);
  save();
  render();

  input.value = '';
  input.focus();
  showMessage('Task added!', 'success');
});

render();
