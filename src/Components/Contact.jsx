import {ThemeContext} from '../ThemeContext'; 
import {useContext} from 'react';
function Contact(){
    const {theme,themeStyle}=useContext(ThemeContext);
    return (
        <div className="page"style={themeStyle[theme]}>
            <h1>Welcome to contact page</h1>
            </div>
    )
}
export default Contact;