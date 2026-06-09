import './Home.css';

export default function Home() {
    return (
        <div className="home-container">
            <div className="home-content">
                <h1>Meeting Management System</h1>
                <p>
                    Welcome to our Meeting Management System. This application helps development teams 
                    efficiently organize, schedule, and manage their meetings. Keep track of all team meetings, 
                    their details, and duration all in one place.
                </p>
                <img src="/meeting-image.jpg" alt="Team meetings" className="home-image" />
            </div>
        </div>
    );
}
