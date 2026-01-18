import { useState } from 'react' //importa el hook useState desde react
import reactLogo from './assets/react.svg' //importa el logo de react desde la carpeta assets
import viteLogo from '/vite.svg' //importa el logo de vite desde la raíz del proyecto
import './App.css' //importa los estilos css del componente

function App() {
    const [count, setCount] = useState(0) //declara el estado count y para que se pueda actualizar

    return (
        <>
            <div>
                <a href="https://vite.dev" target="_blank"> {/*enlace al sitio de vite*/}
                    <img src={viteLogo} className="logo" alt="Vite logo" /> {/*imagen del logo de vite*/}
                </a>
                <a href="https://react.dev" target="_blank"> {/*enlace al sitio de react*/}
                    <img src={reactLogo} className="logo react" alt="React logo" /> {/*imagen del logo de react*/}
                </a>
            </div>
            <h1>Vite + React, Evidencia GA7-220501096-AA4-EV03</h1> {/*título principal*/}
            <div className="card"> {/*contenedor de la tarjeta*/}
                <button onClick={() => setCount((count) => count + 1)}> {/*botón que incrementa el contador*/}
                    count is {count} {/*muestra el valor actual del contador*/}
                </button>
                <p>
                    Edit <code>src/App.jsx</code> and save to test HMR {/*instrucción para probar hot module replacement*/}
                </p>
            </div>
            <p className="read-the-docs">
                Clickea los logos pa ver mas, evidencia de Kevin Daniel Florez Hernandez {/*Mi mensajes*/}
            </p>
        </>
    )
}

export default App //exporta el componente App como exportación por defecto
