import { useState } from "react";
import TareaClass from "../ListaTareas/TareaClass.jsx";
import "./inputTareas.scss";


function ButtonAdd({ tareas, setTareas }) {
  const [inputValue, setInputValue] = useState("");

  function handleInputChange(e) {
    setInputValue(e.target.value);
  }

  function handleAddTarea() {
    if (inputValue.trim() !== "") {
      const nuevaTarea = new TareaClass(inputValue);
      setTareas([nuevaTarea, ...tareas]);
      setInputValue("");
    }
  }

  return (
    <div className="button-tareas">
      <input
        type="text"
        value={inputValue}
        placeholder="Nueva tarea"
        onChange={handleInputChange}
      />
      <button onClick={handleAddTarea}>Agregar</button>
    </div>
  );
}

export default ButtonAdd;
