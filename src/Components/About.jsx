import {ThemeContext} from '../ThemeContext'; 
import {useContext} from 'react';
function About(){
    const {theme,themeStyle}=useContext(ThemeContext);
    return (
        <div className="page"style={themeStyle[theme]}>
            <h1>Welcome to About page</h1>
            </div>
    )
}
export default About;