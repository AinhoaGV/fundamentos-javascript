// Callbacks: Son funciones que se pasan como argumentos a otras funciones para ser ejecutadas posteriormente, generalmente después de que se haya completado una tarea asincrónica o un evento específico. Permiten manejar la asincronía y la interacción en JavaScript.

function login({ username, password, onSuccess, onError, onComplete }) {
    if(username === "admin" && password === "password"){
        const code = "12345";
        onSuccess(code);
    }else{
        const message = "Credenciales incorrectas";
        onError(message);
    }
    onComplete();
}

login({
    username: "admin",
    password: "password",
    onSuccess: (code)=> console.log(`The code is ${code}`),
    onError: (message)=> console.log("Login fallido"),
    onComplete: () => console.log("Proceso de login completado")
});