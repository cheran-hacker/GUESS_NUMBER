import React, { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import Guess from './components/guess';
const App = () => {
  const[score,setScore]=useState(0);
  const[dice,setDice]=useState(1);
  const rollDice=()=>{
  const roll= Math.floor(Math.random()*6)+1;
  setDice(roll)
  setScore(score+roll);
  }
  return (
    <div style={{textAlign:'center'}}>
        <Guess/>
            {/* <hr/>
      <h1>Dice Game</h1>
      <p>You Roll :{dice}</p>
      <p>Total score:{score}</p><hr/>
      <button type='button' className=' btn btn-primary'  onClick={rollDice} >Click for Roll</button> */}

    </div>
  )

}

export default App
