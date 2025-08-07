const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

taskForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const taskName = taskInput.value.trim();
  if (taskName === '') return;

  const li = document.createElement('li');
  li.className = 'task-item';

  const span = document.createElement('span');
  span.innerText = taskName;

  const buttonsDiv = document.createElement('div');
  buttonsDiv.className = 'task-buttons';

  const completeBtn = document.createElement('button');
  completeBtn.innerText = '✔';
  completeBtn.title = 'Mark as completed';
  completeBtn.onclick = function () {
    li.classList.toggle('completed');
  };

  const deleteBtn = document.createElement('button');
  deleteBtn.innerText = '✖';
  deleteBtn.title = 'Delete task';
  deleteBtn.onclick = function () {
    taskList.removeChild(li);
  };

  buttonsDiv.appendChild(completeBtn);
  buttonsDiv.appendChild(deleteBtn);

  li.appendChild(span);
  li.appendChild(buttonsDiv);

  taskList.appendChild(li);
  taskInput.value = '';
});
