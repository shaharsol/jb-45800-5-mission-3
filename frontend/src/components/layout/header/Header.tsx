import { NavLink } from "react-router-dom";
import './Header.css'

export default function Header() {
    return (
        <header>
            <h1>Meetings Management</h1>
            <nav>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/meetings">Meetings</NavLink>
                <NavLink to="/add-meeting">Add Meeting</NavLink>
                <NavLink to="/about">About</NavLink>
            </nav>
        </header>
    )
}
