//Funciones normales
function sumar(a=0,b=0){ //a=0, b=0 podemos darle valor por defecto. Y así definimos que sea numerico.
    if(typeof a !== "number" || typeof b !== "number"){
        return "Error: ambos parámetros debes ser números";
    }
    console.log(arguments); //Son los argumentos que recibe. arguments["0"] es la key.
    return a + b;
}

let resultado = sumar(2,3);
//let resultado = sumar("Hola","Mundo");
console.log("Sumar:", resultado);

//Funciones anónimas
const  restar = function (a, b){
    return a - b;
}

console.log("Restar:", restar(10,3));

//Funciones de flechas-> no tiene this.
//const multiplicar = (a, b) => a * b;//Para una sola expresión puede ir así
const multiplicar = (a, b) => {
    //No se puede utilizar arguments en las funciones de flecha.
    return a * b;//Si lo ponemos entre llaves puede llevar más expresiones y hace falta poner return
}
console.log("Multiplicar", multiplicar(6, 7));

//Funciones recursivas -> se ejecutan inmediatamente después de ser definidas
(function () {
    console.log("Esta función se ejecuta automáticamente desde una función anónima");
})();
((a,b) => {
    console.log("Esta función se ejecuta automáticamente desde una función flecha");
})(3,4);