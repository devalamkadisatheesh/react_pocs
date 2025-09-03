import React, { useState, useEffect } from 'react';

function Counter() {
  const [counter, setCounter] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setCounter((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const handleStop = () => {
    setIsRunning(false);
    setCounter(0);
  };

  return (
    <div  style={{border:"2px solid rgb(198, 238, 238",padding:"10px",boxShadow: '3px 7px 10px rgba(0, 0, 0.1, 0.5'}}>
      <h3>Countdown: {counter}</h3>
      <button className="Buttonanimation" onClick={() => setIsRunning(true)}>Start</button>
      <button className="Buttonanimation" onClick={() => setIsRunning(false)}>Pause</button>
      <button className="Buttonanimation" onClick={handleStop}>Stop</button>
    </div>
  );
}

export default Counter;