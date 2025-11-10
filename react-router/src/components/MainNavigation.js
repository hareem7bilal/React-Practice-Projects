import { Link } from "react-router-dom"
import classes from './MainNavigation.module.css'
function MainNavigation(){
    return <header className={classes.header}>
        <nav>
            <ul className={classes.list}>
                {/* Links only work if theyre wrapped inside of the Router Provider component */}
                <li><Link to="/">Home</Link></li> 
                <li><Link to="/products">Products</Link></li>
            </ul>
        </nav>
    </header>
}
export default MainNavigation