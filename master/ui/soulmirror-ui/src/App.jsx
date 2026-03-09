<<<<<<< HEAD
<<<<<<< HEAD
import SmokeSlider from "./components/SmokeSlider";
import ApparitionChat from "./components/ApparitionChat";
import ForgeVoice from "./components/ForgeVoice";
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
=======
=======
>>>>>>> 5a89ddc (🔥 initial live-sync bootstrap 2025-09-21-10:56:17)
import ApparitionChat from "./components/ApparitionChat";
export default function App(){
  return (
    <div className="h-screen w-screen bg-zinc-950 text-white">
      <h1 className="p-4 font-bold text-2xl">🔥 ForgeOS SoulMirror</h1>
      <ApparitionChat/>
    </div>
  );
}
<<<<<<< HEAD
>>>>>>> 5a89ddc (🔥 initial live-sync bootstrap 2025-09-21-10:56:17)
=======
>>>>>>> 5a89ddc (🔥 initial live-sync bootstrap 2025-09-21-10:56:17)
