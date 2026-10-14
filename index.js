
let todos = [
    {
        id: Date.now()+1,
        text: "Go to Gym",
        isCompleted: false
    }, 
    {
        id: Date.now()+2,
        text: "Revision Web Dev",
        isCompleted: true
    }, 
    {
        id: Date.now()+3,
        text : "Take class",
        isCompleted : false
    }]


const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todo-input");
const todoList = document.querySelector("#todo-list");


todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    console.log( Date.now());

    const todoValue = todoInput.value;
    
    let newTodo = {
        id : Date.now(),
        text:todoValue,
        isCompleted : false
    }
    todos.push(newTodo);
    addTodo(newTodo);
    todoInput.value="";


})


function renderTodo() {
    todoList.innerHTML="";
    todos.forEach(function (todo) {
        addTodo(todo);
//g

    })
}
renderTodo();

function addTodo(todo) {
    const li = document.createElement("li");
    // li.textContent = todo.text;
    li.dataset.id= todo.id;
    li.className ="flex gap=2 border border-slate-300 p-4 rounded-xl ";
    li.innerHTML = `
          
                <input data-id=${todo.id} type="checkbox" ${todo.isCompleted===true ? "checked":""}>
                <p class="flex-1 ml-2">${todo.text}</p>
                <div class="flex gap-2">
                    <button data-action="edit" data-id=${todo.id} >Edit</button>
                    <button data-action="delete" data-id=${todo.id} >Delete</button>
                </div>
            `;
    todoList.append(li);

}

todoList.addEventListener("click",(e)=>{
    let li = e.target.closest("li");
    let btn = e.target.closest("button");
    let action = btn?.dataset.action;
    let id = li?.dataset?.id
    let checkbox = e.target.closest('input[type="checkbox"]');

    if(action === "edit"){
        console.log("editing...");
       
        let currentTodo = todos.find((todo) =>{
        
            if(todo.id === Number(id)){
                return todo;
            }
        })
        console.log(currentTodo);
        todoInput.value = currentTodo.text;
        
    }
    if(action === "delete"){
        deleteTodo(e,id);
    }
    console.log(todos.id);
    if(checkbox){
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
        console.log(todos);
    }
    
})

function deleteTodo(e,id){
        console.log("deleting...");
        e.target.closest("li").remove()
        todos = todos.filter((todo) => {
            if(todo.id !== Number(id)){
                return todo
            }
        })
        // renderTodo();
}