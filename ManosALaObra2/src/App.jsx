import { useState } from 'react'
import './main.css';
import './ComponenteTarea/Tareas.jsx';
import './ComponenteTarea/AddTarea.jsx';
import Tareas from './ComponenteTarea/Tareas.jsx';
import AddTarea from './ComponenteTarea/AddTarea.jsx';

function App() {
  
  return (
    <>

    <label id="Titulo" htmlFor="ListaDeTarea">Lista De Tarea De Gonzalo</label>
    <AddTarea/>

    <Tareas/>
    </>
  );
    
}

export default App