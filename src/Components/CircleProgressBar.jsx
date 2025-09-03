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
      <div className="circle">
          <svg width="100" height="100">
          <circle cx="50" cy="50" r="40" className="progress-background" />
              <circle cx="50" cy="50" r="40" className="progress-circle"strokeDasharray="251" strokeDashoffset={251-(251*progress)/100} />
              </svg>
              <div className="progress-text">{progress}%</div>
      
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