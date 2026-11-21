import { useState, useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [time, setTime] = useState(new Date().toLocaleTimeString())
  useEffect(() =>{
    setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    },1000);

    return () => {
      clearInterval(setInterval);
    };
  }, []);


  return (
 <>
 <h1>Digital Clock</h1>
 <br/>
  <h2>Time : {time}</h2>
 </>
  )
}

export default App
