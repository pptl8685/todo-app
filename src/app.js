const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const emptyState = document.getElementById('empty-state');

let todos = [];

function renderTodos() {
  todoList.innerHTML = '';
  if (todos.length === 0) {
    emptyState.style.display = 'block';
  } else {
    emptyState.style.display = 'none';
  }

  todos.forEach((todo, index) => {
    const li = document.createElement('li');
    li.className = 'flex justify-between items-center bg-gray-50 rounded-lg p-4 shadow-md transition transform hover:scale-[1.02]';

    const span = document.createElement('span');
    span.textContent = todo;
    span.className = 'text-gray-800 text-lg';

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'text-red-500 hover:text-red-700 focus:outline-none';
    deleteBtn.setAttribute('aria-label', `Delete todo: ${todo}`);
    deleteBtn.innerHTML = feather.icons['trash-2'].toSvg({width: 20, height: 20});
    deleteBtn.onclick = () => {
      todos.splice(index, 1);
      renderTodos();
    };

    li.appendChild(span);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
  });
}

todoForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const newTodo = todoInput.value.trim();
  if (newTodo) {
    todos.push(newTodo);
    todoInput.value = '';
    renderTodos();
  }
});

renderTodos();
