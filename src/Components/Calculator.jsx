import React, { useState } from 'react';
import '../App.css';
import {useContext} from 'react';
import {ThemeContext} from '../ThemeContext';
function Calculator() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const {theme} =useContext(ThemeContext);
  const evaluateExpression = (expression) => {
  const validExpress= /^-?\d+(\.\d+)?([+\-*/]-?\d+(\.\d+)?)*$/;
  if(!validExpress.test(expression)){
  return 'Error';}
    let num = 0, total = 0, previousNum = 0;
    let operator = "+";
    let decimalFactor=0;
    for (let i = 0; i <= expression.length; i++) {
        let character = expression[i] || "+"; 

        if (!isNaN(character) && character !== " ") {
          if(decimalFactor>0){
            num+=Number(character)/(10**decimalFactor)
            decimalFactor++;
          }
          else{
            num = num * 10 + Number(character);
           } 
        }
        else if(character=="."){
          decimalFactor=1;
        }

        else if (isNaN(character) || i === expression.length) { 
            if (operator === "*") {
                previousNum *= num;
                console.log(previousNum);
            } else if (operator === "/") {
                if (num === 0) return "Error"; 
                previousNum = previousNum / num;
            } else {
                total += previousNum;
                previousNum = operator === "+" ? num : -num;
            }
            operator = character;
            num = 0;
            decimalFactor=0;
        }
    }

    return total + previousNum; 
};
  const handleClick = (value) => {
    (value === "=")?
      setResult(evaluateExpression(input)):(value === "AC")?setInput("")||setResult(""):(value === "C")?setInput(input.slice(0, -1)):setInput(input + value); 
  };

  const buttons = [
    "7", "8", "9", "/", "AC",
    "4", "5", "6", "*", "C",
    "1", "2", "3", "-", "=",
    "0", ".","+"
  ];
  return (
    <div className={theme}>
    <div className="calculator" >
      <div className="display">
        <div className="input">{input || '0'}</div>
        <div className="result">{result}</div>
      </div>
      <div className="buttons">
        {buttons.map((btn) => (
          <button
            key={btn}
            className={`button ${btn === '=' ? 'equals' : ''} ${btn === 'C' ? 'clear' : ''}`}
            onClick={() => handleClick(btn)}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
    </div>
  );
}

export default Calculator;