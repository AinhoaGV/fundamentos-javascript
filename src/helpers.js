export function render(container, items = [], renderItem ){
    const safeItems = Array.isArray(items) ? items : []; //Validar que items sea un array, si no lo es asignar un array vacío
    container.innerHTML = null; //limpiarlo
    safeItems.forEach((item) => container?.appendChild(renderItem(item)));//Callback //Recorre cada elemento
}