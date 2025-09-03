import React, { useState, useEffect } from 'react';

function ProgressBar() {
  const [progress, setProgress] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setProgress((prev) => (prev < 100 ? prev + 1 : 100));
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const handleStop = () => {
    setIsRunning(false);
    setProgress(0);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '20px',border:"2px solid rgb(198, 238, 238",padding:"10px",boxShadow: '3px 7px 10px rgba(0, 0, 0.1, 0.5' }}>
      <div
        style={{
          height: '20px', width: '500px',
          border: '1px solid rgb(198, 238, 238)',
          margin: '0 auto',
          position: 'relative',
          backgroundColor: '#f3f3f3',
        }}
      >
        <div
          style={{
            height: '100%',
            clipPath:`inset(0 ${100-progress}% 0 0)`,
            background:'linear-gradient(90deg,#04303b,#837daa)',
            transition: 'clip-path 0.1s ease-in-out',
          }}
        ></div>
      </div>
      <div style={{ marginTop: '10px' }}>
        <button className="Buttonanimation" onClick={() => setIsRunning(true)}>
          Start
        </button>
        <button className="Buttonanimation" onClick={() => setIsRunning(false)}>
          Pause
        </button>
        <button className="Buttonanimation" onClick={handleStop}>
          Stop
        </button>
      </div>
    </div>
  );
}

export default ProgressBar;