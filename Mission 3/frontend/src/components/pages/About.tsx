import './About.css';

export default function About() {
    return (
        <div className="about-container">
            <div className="about-content">
                <h1>About Us</h1>
                
                <section className="about-system">
                    <h2>About This System</h2>
                    <p>
                        The Meeting Management System is a comprehensive solution designed for high-tech companies 
                        to manage their development team meetings efficiently. This system provides a centralized 
                        platform for teams to organize, schedule, and track meetings across different departments.
                    </p>
                    <p>
                        Key capabilities include:
                    </p>
                    <ul>
                        <li>Development team management</li>
                        <li>Meeting scheduling and organization</li>
                        <li>Meeting details and duration tracking</li>
                        <li>Color-coded status indicators (orange for upcoming, green for past meetings)</li>
                        <li>Meeting creation, update, and deletion capabilities</li>
                    </ul>
                </section>

                <section className="about-programmer">
                    <h2>About the Programmer</h2>
                    <p>
                        This application was developed as part of a full-stack development project. 
                        The system demonstrates proficiency in:
                    </p>
                    <ul>
                        <li><strong>Backend:</strong> Node.js with Express, TypeScript, and Sequelize ORM</li>
                        <li><strong>Database:</strong> MySQL with proper schema design and relationships</li>
                        <li><strong>Frontend:</strong> React with TypeScript, component-based architecture</li>
                        <li><strong>DevOps:</strong> Docker and Docker Compose for containerization</li>
                        <li><strong>API Design:</strong> RESTful services with proper validation and error handling</li>
                    </ul>
                </section>
            </div>
        </div>
    );
}
