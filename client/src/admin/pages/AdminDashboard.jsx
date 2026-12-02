import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "../../styles/admin-dashboard.css";

function AdminDashboard() {
    const { user } = useAuth();

    const adminCards = [
        {
            title: "Manage Users",
            description: "View, update and manage registered users.",
            icon: "👥",
            link: "/admin/users",
            color: "blue"
        },
        {
            title: "Manage Blogs",
            description: "View, edit and delete all published blogs.",
            icon: "📝",
            link: "/admin/blogs",
            color: "green"
        },
        {
            title: "Create Blog",
            description: "Write and publish a new blog.",
            icon: "✍️",
            link: "/create-blog",
            color: "purple"
        },
        {
            title: "Statistics",
            description: "View BlogHub platform statistics.",
            icon: "📊",
            link: "/admin/statistics",
            color: "orange"
        }
    ];

    return (
        <div className="admin-dashboard">

            {/* Welcome Section */}
            <section className="admin-welcome">
                <div>
                    <span className="admin-welcome-label">
                        ADMIN PANEL
                    </span>

                    <h1>
                        Welcome back, {user?.name || "Admin"}!
                    </h1>

                    <p>
                        Manage BlogHub users, blogs and platform activities.
                    </p>
                </div>

                <div className="admin-welcome-icon">
                    ⚙️
                </div>
            </section>

            {/* Dashboard Heading */}
            <section className="admin-dashboard-heading">
                <h2>Dashboard Overview</h2>
                <p>Select an option to manage your platform.</p>
            </section>

            {/* Management Cards */}
            <div className="admin-dashboard-grid">

                {adminCards.map((card) => (
                    <Link
                        to={card.link}
                        className="admin-card"
                        key={card.title}
                    >
                        <div className={`admin-card-icon ${card.color}`}>
                            {card.icon}
                        </div>

                        <h3>{card.title}</h3>

                        <p>{card.description}</p>

                        <span className="admin-card-link">
                            Open →
                        </span>
                    </Link>
                ))}

            </div>

        </div>
    );
}

export default AdminDashboard;
