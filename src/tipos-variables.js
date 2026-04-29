//Tipos de variables
// var -> no se recomienda su uso: se puede llamar desde otros puntos y cambiar su valor, por lo que no es correcto. A nivel de windows.
// let -> variable de bloque, se puede reasignar
// const -> variable de bloque, no se puede reasignar

//Tipos de datos primitivos
// String -> cadena de texto, se pueden usar comillas simples o dobles
// Number -> números enteros o decimales
// Boolean -> true o false
// Null -> valor nulo, no tiene valor
// Undefined -> valor indefinido, no se ha asignado un valor

//Cadena de texto
let nombre = "Juan";
let apellido = 'Pérez';
const message = "Hola " + nombre + ", que tal";
const message2 = `Hola ${nombre}, que tal`
const edad = 30;

// Tipos de datos compuestos
// Lo puede componer más de un tipo de valor
//Object -> Objetos
const person = {
  name: "Juan",
  age: 30,
  isStudent: false,
  greeting: function(){
    return `Hola, mi nombre es ${this.name} y tengo ${this.age} años`;
  }
}
person.name = "Pedro";
console.log(person.greeting());
//Arrays -> Arreglos
const array = [4, "Hola", true, 4, person]
console.log(array);

const $btnAdd = document.querySelector('button');
const $inputTask = document.querySelector('input');

$btnAdd.addEventListener("click", addTask);

function addTask(){
  const task = $inputTask.value;
  console.log(task);
}

//truthy
//https://developer.mozilla.org/es/docs/Glossary/Truthy
//falsy
//https://developer.mozilla.org/en-US/docs/Glossary/Falsy