const todosStore = JSON.parse(localStorage.getItem("todos")) ?? [];// Cómo getItem me puede devolver un null lo mejor es utilizar es ?? Nullish 

function addTodo(todo){
    //const {id, name, completed} = todo; //Descomponer el objetp
    todosStore.push(todo);
    localStorage.setItem("todos", JSON.stringify(todosStore));
}

function removeTodo(id){
    const updated = todosStore.filter((todo) => todo.id !== id); // Excluye de la lista el id, es decir,todos los que son diferentes
    localStorage.setItem("todos", JSON.stringify(updated));
}

function updateTodo(newTodo){
    const updated = todosStore.map(todo => {
        return todo.id === newTodo.id ? newTodo : todo;
    }); // Recorre una función, por cada elemento
    localStorage.setItem("todos", JSON.stringify(updated));
}

const getTodos = () => todosStore;

export { addTodo, getTodos, removeTodo, updateTodo };