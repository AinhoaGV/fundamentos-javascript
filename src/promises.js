// Promises
// Las promesas son objetos que representan la eventual finalización o fracaso de una operación asíncrona y su valor resultante. Permiten manejar la asincronía de manera más legible y estructurada en comparación con los callbacks tradicionales.

const sleep = (time = 0, message = "") => {
    // Retorna nueva promesa que se resolverá después de un tiempo determinado
    return new Promise((resolve, reject) => {
        if(!message){
            reject("No se proporcionó un mensaje");
            return;
        }
        setTimeout(() => {
            resolve(message);
        }, time);
    });
}

sleep(3000)
.then(message => console.log(message)) // Maneja el resultado exitoso de la promesa
.catch(error => console.error(error)) // Maneja el error si la promesa es rechazada

//FETCH API: Es una API de JavaScript que permite realizar solicitudes HTTP de manera sencilla y moderna. Devuelve una promesa que se resuelve con la respuesta de la solicitud.

fetch("https://jsonplaceholder.typicode.com/todos/1")
.then((response) =>
    response.ok ? response.json() : Promise.reject("Error en la solicitud")
)
.then(({userId, id, title}) =>
    console.log(`My userId : ${userId}, title: ${title}`)
)
.catch((error) => console.error(error));