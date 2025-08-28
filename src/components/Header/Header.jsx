
import { Link, NavLink } from 'react-router-dom';
import './Header.css'
const Header = () => {
    return (
        <nav>
            <Link to="/">Home</Link>
            <Link to="/About">About</Link>
            <NavLink to="/Posts">Posts</NavLink>
            <NavLink to="/Users">Users</NavLink>
            <Link to="/Contact">Contact US</Link>
        </nav>
    );
};

export default Header;