
import './App.css'
import {ThemeProvider} from './ThemeContext';
import Router from './Router/Router';
function App() {


  return (
    <ThemeProvider>
      <div  >
  <Router/>
  </div>
    </ThemeProvider>
  )
}

export default App
