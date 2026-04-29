//Importamos el componente TodoItem
import TodoItem from "./components/item";

//Variables
//const todoList = [];
const $btnAdd = document.querySelector('button');
const $inputTask = document.querySelector('input');
const $list = document.querySelector('ul');

//console.log("boton clicked", $btnAdd);
//Listener de evento button
$btnAdd.addEventListener("click", () => {
  addTask();
  $btnAdd.classList.toggle("active");
})
//Función añadir
function addTask(){
  const task = $inputTask.value.trim();
  //Comprobar si está vacio
  //Añadir a array
  if(task){
    const $li = document.createElement("li");
    $li.innerHTML = TodoItem(task);
    $list.appendChild($li);
    //todoList.push(task);
  }
  //limpiar el campo
  $inputTask.value = "";
  //focus campo
  $inputTask.focus();
  //Mostrar en consola
  //console.log(todoList);
}