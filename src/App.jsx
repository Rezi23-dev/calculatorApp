import React, { useState } from 'react'
import "./App.css"

const App = () => {
  const [number, setNumber] = useState("");


  function getNumber(num) {
    setNumber((prev) => prev + num);
  }

  function clear() {
    setNumber("")
  }

  function calculate() {
    try {
      setNumber(eval(number.toString()))
    } catch {
      setNumber("Error")
    }
  }

  return (
    <div className='box'>
      <div className="top">
        <input type="text" value={number} placeholder='0' readOnly />
      </div>
      <div className="bottom">
        <div className="line">
          <button onClick={() => getNumber("1")}>1</button>
          <button onClick={() => getNumber("2")}>2</button>
          <button onClick={() => getNumber("3")}>3</button>
          <button onClick={clear}>C</button>
        </div>
        <div className="line">
          <button onClick={() => getNumber("4")}>4</button>
          <button onClick={() => getNumber("5")}>5</button>
          <button onClick={() => getNumber("6")}>6</button>
          <button onClick={calculate}>=</button>
        </div>
        <div className="line">
          <button onClick={() => getNumber("7")}>7</button>
          <button onClick={() => getNumber("8")}>8</button>
          <button onClick={() => getNumber("9")}>9</button>
          <button onClick={() => getNumber("*")}>*</button>
        </div>
        <div className="line">
          <button onClick={() => getNumber("+")}>+</button>
          <button onClick={() => getNumber("0")}>0</button>
          <button onClick={() => getNumber("-")}>-</button>
          <button onClick={() => getNumber("/")}>/</button>
        </div>
      </div>
    </div>
  )
}

export default App