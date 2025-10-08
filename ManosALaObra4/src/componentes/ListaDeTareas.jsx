import { useState } from "react";
import Tarea from "./ListaTareas/Tarea.jsx";
import ButtonDelete from "./ListaTareas/ButtonDelete.jsx";
import ButtonAdd from "./ButtonAdd/InputTareas.jsx";
import "./listaDeTareas.scss";
function ListaDeTareas() {
  const [tareas, setTareas] = useState([]);

  const toggleTarea = (id) => {
    setTareas(
      tareas.map((tarea) =>
        tarea.id === id
          ? { ...tarea, completada: !tarea.completada }
          : tarea
      )
    );
  };

  return (
    <div className="ListaTareas">
      <ButtonAdd tareas={tareas} setTareas={setTareas} />

      {tareas.length === 0 ? (
        <p>No hay tareas aún</p>
      ) : (
        [...tareas].reverse().map((tarea) => (
          <div key={tarea.id} className="item-tarea">
            <Tarea
              id={tarea.id}
              titulo={tarea.titulo}
              completada={tarea.completada}
              onChange={() => toggleTarea(tarea.id)}
            />
            <ButtonDelete
              tareas={tareas}
              setTareas={setTareas}
              idEliminar={tarea.id}
            />
          </div>
        ))
      )}
    </div>
  );
}

export default ListaDeTareas;
