import "./Header.css"
import { Link } from "react-router-dom"

export default function Header() {
    return (
        <div className="Header">
            <nav className="navbar">
                <div className="nav-brand">Meeting Management System</div>
                <ul className="nav-links">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li><Link to="/meetings">Meetings</Link></li>
                    <li><Link to="/add-meeting">Add Meeting</Link></li>
                </ul>
            </nav>
        </div>
    )
}