import { Link } from "react-router-dom";
import "../styles/not-found.css";

function NotFound() {
    return (
        <div className="not-found-container">
            <h1>404</h1>
            <h2>Page Not Found</h2>
            <p>The page you're looking for doesn't exist.</p>

            <Link to="/">Back to Home</Link>
        </div>
    );
}

export default NotFound;