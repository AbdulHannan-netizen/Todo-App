
let todos = JSON.parse(localStorage.getItem("todos") ) || [];

let editTodoId = null;


const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todo-input");
const todoList = document.querySelector("#todo-list");
const formBtn = document.querySelector("#form-btn");
const taskCount = document.querySelector("#task-count");
const completeCount = document.querySelector("#complete-count");

todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // console.log( Date.now());

    const todoValue = todoInput.value.trim();
    if(!todoValue){
        return;
    }


    if(editTodoId){
        
        todos=todos.map((todo) => {
            if(todo.id === Number(editTodoId)){
                return{
                    ...todo,
                    text: todoValue
                }
            }
            return todo;
        })
        
        editTodoId = null;
        formBtn.textContent = "Add"
        localStorage.setItem("todos",JSON.stringify(todos))
    }
    else{
        let newTodo = {
        id : Date.now(),
        text:todoValue,
        isCompleted : false
    }
    todos.push(newTodo);
    
    addTodo(newTodo);
    localStorage.setItem("todos",JSON.stringify(todos))
    }
    renderTodo();
   
    todoInput.value="";


})


function renderTodo() {
    todoList.innerHTML="";
    todos.forEach(function (todo) {
        addTodo(todo);
//g

    })
    taskCount.textContent = `TASK(${todos.length})`;
    completeCount.textContent = `COMPLETED : ${todos.filter((todo) => todo.isCompleted).length}`
}
renderTodo();

function addTodo(todo) {
    const li = document.createElement("li");
    // li.textContent = todo.text;
    li.dataset.id= todo.id;
    li.className =`flex gap=2 border border-slate-300 p-4 rounded-xl ${todo.isCompleted ?"bg-blue-50":""}`;
    li.innerHTML = `
          
                <input data-action="toggle" data-id=${todo.id} type="checkbox" ${todo.isCompleted===true ? "checked":""}>
                <p class="flex-1 ml-2 max-w-60 overflow-x-scroll scrollbar-none ${todo.isCompleted ? "line-through text-red-400" : ""}" >${todo.text}</p>
                <div class="flex gap-2">
                    <button class="text-yellow-500 ml-2 bg-yellow-50 pr-2 pl-2 rounded-md " data-action="edit" data-id=${todo.id} >Edit</button>
                    <button class="text-pink-500 bg-pink-50 pr-2 pl-2 rounded-md " data-action="delete" data-id=${todo.id} >Delete</button>
                </div>
            `;
    todoList.append(li);

}

todoList.addEventListener("click",(e)=>{
    let li = e.target.closest("li");
    let btn = e.target.closest("button");
    let action = e.target.dataset.action;
    let id = li?.dataset?.id
    let checkbox = e.target.closest('input[type="checkbox"]');

    if(action === "edit"){
        console.log("editing...");
       
        startEdit(id);
        
    }
    if(action === "delete"){
        deleteTodo(e,id);
    }
    console.log(todos.id);
    if(action === "toggle"){
        console.log("toggling..");
        todos = todos.map((todo) =>{
            if(todo.id === Number(id)){
                
                return {
                    ...todo,
                    isCompleted : !todo.isCompleted
                }
            }
            return todo;
        })
        localStorage.setItem("todos",JSON.stringify(todos))

        
    }
    renderTodo();
    
})

function deleteTodo(e,id){
        console.log("deleting...");
        e.target.closest("li").remove()
        todos = todos.filter((todo) => {
            if(todo.id !== Number(id)){
                return todo
            }
        })
        localStorage.setItem("todos",JSON.stringify(todos))
        
        // renderTodo();
}

function startEdit(id){
    editTodoId = id;
    let currentTodo = todos.find((todo) =>{
        
            if(todo.id === Number(id)){
                return todo;
            }
        })
        todoInput.value = currentTodo.text;
        formBtn.textContent = "Update";
        todoInput.focus();
        localStorage.setItem("todos",JSON.stringify(todos))
}