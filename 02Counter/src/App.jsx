import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setcount] = useState(10);
  const counterStyle = {
    color: count > 0 ? 'green' : count < 0 ? 'red' : 'grey',
  };

  return (
    <>
      <div className='app'>
        <div className='counter-card'>
          <h1>React Counter</h1>

          <p className='counter-value'>
            Counter Value : <span style={counterStyle}>{count}</span>
          
            </p>
            <div className='button-group'>
              {/* Increase button */}
              <button 
              className='increase'
              onClick = {() => setcount(count+1)}
              >
                Increase
              </button>

              {/*Decrease button */}
              <button 
              className='decrease'
              onClick={() => setcount(count-1)}
              >
                Decrease
              </button>

              {/*Reset button */}
              <button
              className='reset'
              onClick={() => setcount(10)}
              >
                Reset
              </button>

            </div>
          </div>
        </div>
    </>
  )
}

export default App
