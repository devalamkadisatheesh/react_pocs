import {useState,useEffect} from 'react';
function Game() {
    const [time,setTime]=useState(10);
    const [count,setCount]=useState(0);
    const [active,setActive]=useState(false);
    const [score,setScore]=useState(0)
   
    useEffect(()=>{
        if(active && time>0){
        const timer=setInterval(()=>{
            setTime((prev)=>prev-1);
        },3000);
        return()=>{
             clearInterval(timer);
        }
    }
    else if(time===0){
        if(count>localStorage.getItem('score')){
            localStorage.setItem('score',count);
        }
        
        setActive(false);
    }
    },[time,active])
    const startgame=()=>{
        setTime(10);
        setCount(0);
        setActive(true);

    }
    const handle=()=>{
        if(active){
        setCount(count+1);
        }
    }
    return (
        <div style={{textAlign:'center',padding:'10px',margin:'10px',fontFamily:'calibria',fontSize:'25px'}}>
            <div style={{margin:'10px'}}>
            Time Left:<b>{time}</b><br/>
            </div>
            <div style={{margin:'10px'}}>
            Score:{count}<br/>
            </div>
            <div style={{margin:'10px'}}>
            TopScore:{localStorage.getItem('score')}
            </div>
            
            <br/>
            <button onClick={handle} >Hit me Fast</button><br/>
            <br/>
           <button onClick={startgame}>Start</button><br/>
           {
            time===0?`play Again the game click on startgame and start to count`:''
            }
            
        </div>
    )
}
export default Game;