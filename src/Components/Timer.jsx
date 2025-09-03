import {useState,useEffect} from 'react';

function Timer(){
    const [time,setTime]=useState(5);
    useEffect(()=>{
        if(time!==0){
        const interval=setInterval(()=>{
        setTime((prev)=>prev=prev-1)
    },1000);
    return()=>{
        clearInterval(interval);
    }
}
    })
    return(
     <div>
             <div className="circle">
          <svg width="400" height="400">
          <circle cx="200" cy="200" r="160" className="progress-background" />
              <circle cx="200" cy="200" r="160" className="progress-circle"strokeDasharray="251" strokeDashoffset={251-(251*time)/10} />
              </svg>
              <div className="progress-text">  <h1 style={{fontSize:'60px'}}>{time!=0?` ${time}`:(<h1 style={{color:'white',textAlign:'center'}}>Start chey</h1>)}</h1></div>
      
      </div>

         </div>
    )
}
export default Timer;
