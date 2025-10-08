import "./tarea.scss";
function Tarea({ id, completada, titulo, onChange }) {
  return (
    <div className="tarea">
      <input 
        type="checkbox" 
        id={id}
        checked={completada}
        onChange={onChange}
      />
      {completada ? <s>{titulo}</s> : titulo}
    </div>
  );
}

export default Tarea;
