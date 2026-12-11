import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [color, setColor] = useState("black");

  return (
    <>
    <div className="width-full h-screen duration-500" style={{ backgroundColor: color }}>
      <div className=" fixed flex flex-wrap top-5 justify-center align-center inset-x-0 px-5">
      <div className="flex flex-wrap justify-center gap-3 rounded-xl px-2 py-2 shadow-lg bg-white">
        <button 
        onClick={() => setColor("red")}
        className="outline-none rounded-xl text-white shadow-lg p-1"
        style={{ backgroundColor: "red" }}
        >Red</button>
          <button 
        onClick={() => setColor("green")}
        className="outline-none rounded-xl text-white shadow-lg p-1"
        style={{ backgroundColor: "green" }}
        >Green</button>
          <button 
        onClick={() => setColor("blue")}
        className="outline-none rounded-xl text-white shadow-lg p-1"
        style={{ backgroundColor: "blue" }}
        >Blue</button>
          <button 
        onClick={() => setColor("pink")}
        className="outline-none rounded-xl text-white shadow-lg p-1"
        style={{ backgroundColor: "pink" }}
        >Pink</button>

          <button 
        onClick={() => setColor("yellow")}
        className="outline-none rounded-xl text-black shadow-lg p-1"
        style={{ backgroundColor: "yellow" }}
        >Yellow</button>
          <button 
        onClick={() => setColor("olive")}
        className="outline-none rounded-xl text-white shadow-lg p-1"
        style={{ backgroundColor: "olive" }}
        >Olive</button>
          <button 
        onClick={() => setColor("maroon")}
        className="outline-none rounded-xl text-white shadow-lg p-1"
        style={{ backgroundColor: "maroon" }}
        >Maroon</button>
          <button 
        onClick={() => setColor("gray")}
        className="outline-none rounded-xl text-white shadow-lg p-1"
        style={{ backgroundColor: "gray" }}
        >Gray</button>
        </div>

</div>
    </div>
  
    </>
  )
}

export default App
