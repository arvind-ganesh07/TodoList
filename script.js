const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskCount = document.getElementById('taskCount');
const taskList = document.getElementById('taskList');

let tasks = JSON.parse(localStorage.getItem('todo_saves')) || [];

function saveTasks() {
    localStorage.setItem('todo_saves', JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = "";
    
    let incompleteCount = 0;

    tasks.forEach(function(task, index) {
        
        const newListItem = document.createElement('li');
        newListItem.textContent = task.text + " ";

        if (task.completed === true) {
            newListItem.style.textDecoration = 'line-through';
        } else {
            incompleteCount = incompleteCount + 1;
        }

        
        newListItem.addEventListener('click', function() {
            task.completed = !task.completed; 
            saveTasks();    
            renderTasks();  
        });

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = '❌';
        
        deleteBtn.addEventListener('click', function(event) {
            event.stopPropagation(); 
            tasks.splice(index, 1); 
            saveTasks();    
            renderTasks();  
        });

        newListItem.appendChild(deleteBtn);
        
        taskList.appendChild(newListItem);
    });

    taskCount.textContent = incompleteCount;
}

renderTasks();

function addTask() {
    const taskText = taskInput.value;

    if (taskText === "") {
        return; 
    }

    const newTaskObject = {
        text: taskText,
        completed: false 
    };

    tasks.push(newTaskObject);

    saveTasks();
    renderTasks();

    taskInput.value = "";
}

addBtn.addEventListener('click', addTask);