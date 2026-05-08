import { addTodo, getTodos, updateTodo, removeTodo } from "./store";
//Importamos el componente TodoItem
import TodoItem from "./components/item";
import { render } from "./helpers";
//Variables
//const todoList = [];
const $btnAdd = document.querySelector('button');
const $inputTask = document.querySelector('input');
const $list = document.querySelector('#list');
document.addEventListener("DOMContentLoaded", () => {
  render($list, getTodos(), (todo) =>
    TodoItem(
      todo,
      (newTodo) => updateTodo(newTodo),
      (id) => removeTodo(id)
    )
  );
})


//console.log("boton clicked", $btnAdd);
//Listener de evento button
$btnAdd.addEventListener("click", () => {
  addTask();
  $btnAdd.classList.toggle("active");
})
//Función añadir
function addTask(){
  const task = $inputTask.value.trim(); 

  //Añadir a array
  if(task){
    const id = Date.now().toString(36);
    const todo = {id, name : task, completed : false}; //Si el valor tiene el mismo nombre de variable de la clave se puede dejar solo la variable
    addTodo(todo);// Agregar tarea a store
    //const $li = TodoItem(task);
    //$list.appendChild($li);
    render($list, getTodos(), (todo) =>
      TodoItem(
        todo,
        (newTodo) => updateTodo(newTodo),
        (id) => removeTodo(id)
      )
    );
  }
  //limpiar el campo
  $inputTask.value = "";
  //focus campo
  $inputTask.focus();
  //Mostrar en consola
  //console.log(todoList);
}