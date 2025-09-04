import React, { useState } from 'react'
const Guess = () => {
    const target=3;
    const[guess,Setguess]=useState("");
    const[message,setMessage]=useState("");
const check= ()=>{
    const num=parseInt(guess,10);
    if(isNaN(num)){
        setMessage("Please Enter a Number");
    }
    else if(num>10){
      setMessage("Please Enter a Number Between 1 to 10");
    }
    else if(num<0){
            setMessage("Please Enter a Number Between 1 to 10");
    }
    else {
     if(num===target){
        setMessage("Yay! You guessed Correctly");
    }
    else if(num<target){
        setMessage("Less Number");
    }
    else if(num>target){
        setMessage("Highest Number");
    }
  }
}
  return (
    <div>
      <h1>Guessing Game</h1><br/>
      <p>Guess the Number</p>
      <input type='number' value={guess} onChange={(e)=>Setguess(e.target.value)} className='border p-2 rounded mr-2'></input><br/>
      <hr/>
      <button type='button' className=' btn btn-primary' onClick={check}>Guess</button>
      <p className='mt-4'>{message}</p>
    </div>
  )
}
export default Guess