import React, { useState } from 'react';
import '../App.css';

function DiceGame() {
  const [player1Roll, setPlayerRoll] = useState(null);
  const [currentPlayer, setCurrentPlayer] = useState(true);
  const [result, setResult] = useState('');
  const [result1,setResult1]=useState(0);
  const [result2,setResult2]=useState(0);
  const [intimation,setIntimation] =useState('');
  const rollDice = (currentPlayer) => {
    if(result1>15){
      setResult('Player1 win enjoy');
    }
    else if(result2>15){
         setResult('Player2 win enjoy');
    }
    else{
     if (currentPlayer) {

      const roll = Math.floor(Math.random() * 6) + 1;
      setPlayerRoll(roll);
      setResult1((prev)=>prev+roll);
      if(roll==2){
        setResult1(0);
      }
      setCurrentPlayer(!currentPlayer);
    } else {
      const roll = Math.floor(Math.random() * 6) + 1;
      setPlayerRoll(roll);
      setResult2((prev)=>prev+roll);
      if(roll==2){
        setResult2(0);
      }
      setCurrentPlayer(!currentPlayer)
    }
  }
  };
  const resetGame = () => {
    setPlayerRoll(null);
    setResult('');
    setCurrentPlayer(true);
    setResult1(0);
    setResult2(0);
  };

  return (
    <div className="App" style={{fontFamily:'calibria'}}>
      <h1>Dice Game</h1>
       <h4>dice==2 then result 0</h4>
      <div className="dice-container">
        <div>
          <h2>Player 1</h2>
          <h3>{result1}</h3>
          
        </div>
        <div>
          <h2>Player 2</h2>
          <h3>{result2}</h3>
        </div>
        
      </div>
      <div className="dice" style={{textAlign:"center",marginLeft:"50px"}}onClick={()=>{rollDice(currentPlayer)}} ><span>{player1Roll ? player1Roll : '-'}</span></div>
  <h3>{!result&&<h3>{ currentPlayer?"PLAYER 1 ":"PLAYER 2"}</h3>}</h3>
      <div>
     
      {result && <h2 style={{color:'brown'}}>{result}</h2>}

      <button className="reset-btn" onClick={resetGame}>Reset Game</button>
    </div>
    </div>
  );
}

export default DiceGame;