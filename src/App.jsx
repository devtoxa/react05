
import './App.css'
import Viewer from './component/Viewer'
import Controller from './component/Controller'
import { useEffect, useState } from 'react'

function App() {
  const [count, setCount] = useState(0)
  const handleSetCount = (v) => {
    setCount(count + v)
  }
  const [text, setText] = useState('')
  const handleChangeText = (e) => {
    setText(e.target.value)
  }
  //콜백함수, 배열
  useEffect(() => {
    console.log('update', text, count)
  }, [text, count])
  return (
    <div className="App">
      <h1>
        Simple Counter
      </h1>
      <section>
        <input onChange={handleChangeText}></input>
        <h3>{text}</h3>
      </section>
      <section>
        <Viewer count={count} />
      </section>
      <section>
        <Controller handleSetCount={handleSetCount} />
      </section>
    </div>
  )
}

export default App
