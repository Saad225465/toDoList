const todoList = [
  {name: 'make dinner', 
  dueDate: '2025-12-27'
  } ,{
    name: 'wash dishes',
    dueDate: '2025-12-27'
  }  ];
renderTodoList();
function renderTodoList(){
  let todoListHTML = '';
  todoList.forEach(function(todoObject,index){
    // const todoObject = todoList[i];
    // destructuring 
    // const name = todoObject.name;
    const {name,dueDate} = todoObject;
    // const dueDate = todoObject.dueDate;
    const html = `
      <div>${name}</div>
      <div> ${dueDate}</div>
      <button onclick="
      todoList.splice(${index},1);
      renderTodoList();
      saveToStorage();
      " class="delete-todo-button"> Delete</button>`;
    todoListHTML += html;
  })

    document.querySelector('.js-todo-list').innerHTML = todoListHTML
}
function addTodo(){
    const inputElement = document.querySelector('.js-name-input');
    const name = inputElement.value;
    const dateInputElement = document.querySelector('.js-due-date-input');
    const dueDate = dateInputElement.value;
    todoList.push({
      // name: name,
      // dueDate: dueDate
      name,
      dueDate
    });
    inputElement.value = '';
    renderTodoList();
    saveToStorage();
}
function saveToStorage(){
  localStorage.getItem('todoList',JSON.stringify(todoList));
}