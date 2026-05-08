//Spread oprator

const numbers = [1,2,3];

numbers.push(4);

//Spread operatir en array -> permite expandir los elementos de un array
console.log(...numbers);// Los ... descomponen 

const newNumbers = [...numbers, 5]; //Crea un nuevo array con los elementos de numbers y el nuevo elemento
console.log({numbers, newNumbers});
console.log([-2, -1, 0, ...newNumbers, 6, 7, 8]);

const [ , a, b, c] = numbers;// Crea una copia del array numbers
console.log({ a, b, c });//(omitido) a:2, b:3, c: undefined

//Spread operator en objetos  -> peermite expandir las propuestas de un objeto

const person = {
    name: "Juan",
    age: 30,
};
//person.email = "pepito@example.net";
const newPerson = {...person, email: "juan@example.com" }; // Crea un nuevo objeto con las propiedades de person y la nueva propiedad email.

console.log({ person, newPerson });

//Funciones
function sumar(...numbers){ //Viene bien cuando no sabemos la cantidad de valores que vamos a recibir
    let total = 0;
    for (const number in numbers){
        total += numbers[number];
    }
    return total;
}
console .log(sumar(1,2,3,4,5));// lo convierte en array con ... = 15

//Objetos
function getMessage({name, age}){
    return `Hola, mi nombre es ${name ?? "John Doe"} y tengo ${age ?? 0} años`;
}
console.log(getMessage({name: "Ainhoa", age: 41}));//person

function getMessage2(person){
    const {age, name, email = "default@example.net" } = person;// Desestructuración de objetos -> permite extraer las propiedades de un objeto y asignarlas a variables
    return `Hola, mi nombre es ${name ?? "John Doe"} y tengo ${age ?? 0} años. ${email}`;
}
console.log(getMessage2(person));