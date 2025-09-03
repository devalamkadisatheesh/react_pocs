

import Home from '../Components/Home'
import Calculator from '../Components/Calculator';
import CircleProgressBar from '../Components/CircleProgressBar';
import Counter from '../Components/Counter';
import LoanCalci from '../Components/LoanCalci';
import Todo from '../Components/Todo';
import ProgressBar from '../Components/ProgressBar'
import About from '../Components/About'
import Header from '../Components/Header'
import Contact from '../Components/Contact';
import {BrowserRouter,Routes,Route} from 'react-router';
import Clock from '../Components/Clock';
import '../App.css'
import Timer from '../Components/Timer';
import {useContext} from 'react';
import {ThemeContext} from '../ThemeContext';
import Game from '../Components/Game';
import DiceGame from '../Components/DiceGame';
function Router(){
    const {theme,toggleTheme} =useContext(ThemeContext);
    return(
        
             
             <BrowserRouter>
             <Header/>
             <div className={`content `}style={{background:theme==='light'?'linear-gradient(135deg,rgb(221, 209, 209),rgb(235, 241, 241))':'linear-gradient(black,gray)',color:theme==='light'?'black':'white',borderRadius:'20px'}} >
             <Routes>
                 
                 <Route path="/" element={<Home/>}/>
                 <Route path="/about" element={<About/>}/>
                 <Route path="/contact" element={<Contact/>}/>
                 <Route path="/calculator" element={<Calculator/>}/>
                 <Route path="/circleprogressbar" element={<CircleProgressBar/>}/>
                 <Route path="/progressbar" element={<ProgressBar/>}/>
                 <Route path="/loancalci" element={<LoanCalci/>}/>
                 <Route path="/counter" element={<Counter/>}/>
                 <Route path="/todo" element={<Todo/>}/>
                 <Route path="/clock" element={<Clock/>}/>
                 <Route path="/timer" element={<Timer/>}/>
                 <Route path="/game" element={<Game/>}/>
                 <Route path="/dicegame" element={<DiceGame/>}/>

                 </Routes>
                 </div>
             </BrowserRouter>
             
           
    )
}
export default Router;