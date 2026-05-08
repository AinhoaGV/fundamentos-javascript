
export default function TodoItem(//Solo puede haber un export
    todo,
    onEdit = (newTodo) => {},
    onDelete = (id) => {}
){
    const {id, name, completed } = todo;
    //creamos la referencia al elemento
    const $li = document.createElement("li");
    //Le asignamos el contenido HTML al elemento li, inclutendo los botones de editar y eliminar
    $li.innerHTML= `
        <div class="todo-item">
        <input type="text" value="${name}" readonly />
        <button class="btn-edit">Editar</button>
        <button class="btn-delete">Eliminar</button>
        </div>
    `;
    //registramos lo eventos de click para los botones de editar y eliminar, llamando a las uncines de onEdit y onDelete respectivamente
    const $btnEdit = $li.querySelector(".btn-edit"); //[atributo] este sería el selector
    const $btnDelete = $li.querySelector(".btn-delete");
    const $input = $li.querySelector("input");

    $btnEdit.addEventListener("click", () => {
        $input.classList.toggle("editable");
        if($input.hasAttribute("readonly")){
            $input.removeAttribute("readonly");
            $btnEdit.textContent = "Guardar";
        }else{
            $input.setAttribute("readonly", true);
            $btnEdit.textContent = "Editar";
            const newTodo = {id, name: $input.value.trim(), completed};
            onEdit(newTodo);
        }
    });

    $btnDelete.addEventListener("click", () => {
        $li.remove();
        onDelete(id);
    });//Elimina del DOM
    //Retornamos el elemento li creado
    return $li;
}