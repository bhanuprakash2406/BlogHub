import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/dashboard.css";

function Dashboard() {
    const { user } = useAuth();

    const dashboardCards = [
        {
            title: "My Blogs",
            description: "View, edit and delete your published blogs.",
            icon: "📝",
            link: "/my-blogs",
            color: "blue"
        },
        {
            title: "Create Blog",
            description: "Write your ideas and publish a new blog.",
            icon: "✍️",
            link: "/create-blog",
            color: "green"
        },
        {
            title: "My Profile",
            description: "View and update your account information.",
            icon: "👤",
            link: "/profile",
            color: "purple"
        }
    ];

    return (
        <div className="dashboard-container">

            {/* Welcome Section */}
            <div className="dashboard-welcome">
                <div>
                    <h1>
                        Welcome back, {user?.name || "User"}!
                    </h1>

                    <p>
                        Manage your blogs and account from your dashboard.
                    </p>
                </div>

                <span className="dashboard-user-icon">
                    👋
                </span>
            </div>

            {/* Dashboard Heading */}
            <div className="dashboard-heading">
                <h2>Dashboard Overview</h2>
                <p>Choose an option to get started.</p>
            </div>

            {/* Dashboard Cards */}
            <div className="dashboard-grid">

                {dashboardCards.map((card) => (
                    <Link
                        to={card.link}
                        className="dashboard-card"
                        key={card.title}
                    >
                        <div className={`dashboard-icon ${card.color}`}>
                            {card.icon}
                        </div>

                        <h3>{card.title}</h3>

                        <p>{card.description}</p>

                        <span className="dashboard-card-link">
                            Open →
                        </span>
                    </Link>
                ))}

            </div>

        </div>
    );
}

export default Dashboard;
