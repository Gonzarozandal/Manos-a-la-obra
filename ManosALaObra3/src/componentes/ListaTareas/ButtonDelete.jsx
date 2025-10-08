function ButtonDelete({ tareas, setTareas, idEliminar }) {
  function handleDeleteTarea() {
    setTareas(tareas.filter((tarea) => tarea.id !== idEliminar));
  }

  return (
    <button className="delete" onClick={handleDeleteTarea}>Eliminar</button>
  );
}

export default ButtonDelete;
