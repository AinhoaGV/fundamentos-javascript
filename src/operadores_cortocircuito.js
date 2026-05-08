const data = null;

// El operador OR (||) devuelve el primer valor verdadero que encuentra o el último valor si todos son falsos
//Operadores de cortocircuito
const result1 = data || "Valor por defecto";
console.log({ result1 });

// El operador AND (&&) devuelve el primer valor falso que encuentra o el último valor si todos son verdaderos

const result2 = data && "valor por defecto";
console.log({ result2 });

// Operadr ternario .> condición ? valor si es verdadero : valor si es falso.

const result3 = data ? "valor positivo" : "valor falso";
console.log({ result3 });

//Nullish coalescing operator (??) devuelve el primer valor que no sea null o undefined
const result4 = data ?? "Valor por defecto"
console.log({ result4 });

// Optional chaining (?.) -> permite acceder a propiedades de un objeto sin causar un error si la propiedad no existe
const user = { name: "Ainhoa", email: "ainhoa@example.net"};
console.log(user.email?.trim());//Si user.email es undefined o null, no se intentará llamar a trim() y el resultado será undefined en lugar de causar un error

console.log(user.info?.addres?.street); // SI user.info es undefined o null, no se intentará acceder a address.street y el resultado será undefined en lugar de causar un error

//Nullish coalescing assignment (??=)
const a = { duration: 50 };

a.speed ??= 25;
console.log(a.speed);
// Expected output: 25

a.duration ??= 10;
console.log(a.duration);
// Expected output: 50


try{
    const b = await fetch("https://jsonplaceholder.typicode.com/todoss/1").then(
        (res) => res.json() ?? "Valor por defecto"
    );
    console.log({ b });
}catch(error){
    console.log(error);
}
//El operador de asignación de fusión nula (??=) asigna un valor a una variable solo si esa variable es null o undefined. En el ejemplo anterior, si la respuesta de la API es null o undefined, se asignará "Valor por defecto" a b. Si la respuesta es válida, b contendrá el resultado de la API.
// &&= es el operador de asignación AND, que asigna un valor a una variable solo si esa variable es verdadera. En el ejemplo anterior, si la respuesta de la API es verdadera (no null ni undefined), se asignará el resultado de la API a b. Si la respuesta es falsa, b no se modificará y mantendrá su valor original (undefined en este caso).
//||= es el operador de asignación OR, que asigna un valor a una variable solo si esa variable es falsa. En el ejemplo anterior, si la respuesta de la API es falsa (null o undefined), se asignará "Valor por defecto" a b. Si la respuesta es verdadera, b no se modificará y mantendrá su valor original (undefined en este caso).
const b = await fetch("https://jsonplaceholder.typicode.com/todoss/1").then(
    (res) => res.json()
);
b.title ??= "Valor por defecto";
console.log({ b });