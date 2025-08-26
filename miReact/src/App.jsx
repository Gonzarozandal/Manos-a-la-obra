import { useState } from 'react'
import './main.css';
function App() {
  
  return (
    <>

    <label id="Titulo" htmlFor="ListaDeTarea">Lista De Tarea De Gonzalo</label>


    <div className='AddTarea'>
    <input type="text" id="ListaDeTarea" placeholder='Ingrese la tarea'/>
    <button type="button">ADD</button>
    </div>

    
    <div className='Tarea'>
    <input type="checkbox" id="checkTarea"/>
    <label htmlFor="checkTarea">Tarea 1</label>
    <button>🗑️</button>
    </div>

    <div className='Tarea'>
    <input type="checkbox" id="checkTarea2"/>
    <label htmlFor="checkTarea2"> <s> Tarea 2 </s></label>
    <button>🗑️</button>
    </div>
    
    <div className='Tarea'>
    <input type="checkbox" id="checkTarea3"/>
    <label htmlFor="checkTarea3">Tarea 3</label>
    <button>🗑️</button>
    </div>
    

    <div className='Tarea'>
    <input type="checkbox" id="checkTarea4"/>
    <label htmlFor="checkTarea4"> <s>Tarea 4 </s></label>
    <button>🗑️</button>
    </div>




    </>
  );
    
}

export default App
