import {ThemeContext} from '../ThemeContext'; 
import {useContext} from 'react';
function Home(){
    const {theme,themeStyle}=useContext(ThemeContext);
    return (
        <div className={`page ${theme}`}style={themeStyle[theme]}>
            <h1>Welcome to home page</h1>
            </div>
    )
}
export default Home;