import {createContext,useState, use} from 'react';
export const ThemeContext=createContext();
export const ThemeProvider=({children})=>{
    const [theme,setTheme]=useState('light');
    const toggleTheme=()=>{
         setTheme((prev)=>prev==='light'?'dark':'light');
    }
    const themeStyle={
       light:{
           backgroundColor:'light',
           color :'dark',
       },
       dark:{
        backgroundColor:'dark',
        color :'light',
    },

    }
    return(
    <ThemeContext.Provider value={{theme,toggleTheme,themeStyle}}>
          {children}
        </ThemeContext.Provider>
    )
}