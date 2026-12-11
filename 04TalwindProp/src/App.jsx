import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Card from './Components/Card'
function App() {
 
  return (
    <>
   <h1 className="text-4xl font-extrabold text-white bg-gradient-to-r from-indigo-600 to-purple-600 p-6 rounded-xl shadow-lg text-center">
  Components
</h1>
    <div className="min-h-screen flex justify-center items-center gap-6">
  <Card username="Manoj" btntext="View more"/>
  <Card username="Amit" btntext="Know more"/>
</div>
    </>
  )
}

export default App
