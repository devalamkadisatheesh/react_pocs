import React, { useState, useEffect } from 'react';

function Clock() {
  const [time, setTime] = useState(new Date());
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let interval;
    if (!isPaused) {
      interval = setInterval(() => {
        setTime(new Date());
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <div style={{border:"2px solid rgb(198, 238, 238",padding:"10px",boxShadow: '3px 7px 10px rgba(0, 0, 0.1, 0.5'}}>
      <h3>Clock: {time.toString()}</h3>
      <button  className="Buttonanimation" onClick={() => setIsPaused(!isPaused)}>
        {isPaused ? 'Resume' : 'Pause'}
      </button>
    </div>
  );
}

export default Clock;