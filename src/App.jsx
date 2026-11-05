import { useRef, useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [text, setText] = useState('')
  const handleCount = (step) => {
    setCount(count + parseInt(step))
  }
  const handleInput = (e) => {
    setText(e.target.value)
  }

  const array = ["-1", "-10", "-100", "+100", "+10", "+1"];
  return (
    <div>
      <h1>Simple Counter</h1>
      <input onChange={handleInput} />
      <h2>{text}</h2>
      <div>
        {array.map((element, i) => (
          <button key={i}
            type="button"
            className="counter"
            onClick={() => handleCount(element)}
          >
            {element}
          </button>
        ))}
        <div>{count}</div>
      </div>
    </div>
  )
}

export default App
