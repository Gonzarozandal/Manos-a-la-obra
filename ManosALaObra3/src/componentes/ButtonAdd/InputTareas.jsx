import { useState } from "react";
import TareaClass from "../ListaTareas/TareaClass.jsx";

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
    <div className="button-add-container">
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
