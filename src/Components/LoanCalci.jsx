import {useState} from 'react';
import {useContext} from 'react';
import {ThemeContext} from '../ThemeContext';
function Loancalci(){
    const {theme} =useContext(ThemeContext);
    const [data,setData]=useState({
        amount:'',
        time:'',
        rate:''
    })
    const [result,setResult]=useState(0);
    const handle=(e)=>{
        setData({...data,[e.target.name]:e.target.value});
    }
    const calculate=(data)=>{
        const value=((data.time*data.rate*data.amount)/100)
         console.log(value);
      setResult(value);
    }

    return (
            <div className={`loancalci ${theme}`} style={{boxShadow: '3px 7px 10px rgba(0, 0, 0.1, 0.5'}}>
                

                    <input className="inputs"type="text" value={data.amount}name="amount" onChange={handle} placeholder="Principle amount" /><br/><br/>
                    <input className="inputs" type="text" value={data.time} name="time" onChange={handle}placeholder="Time in months"/><br/><br/>
                    <input  className="inputs"type="text"value={data.rate} name="rate" onChange={handle} placeholder="Rate of interest"/><br/><br/>
                    <button className="button"type="submit" onClick={()=>calculate(data)}>Calculate</button>
                    
                    <div className="result" >
                    
                        {result}
                        </div>
            </div>
    )
}
export default Loancalci;