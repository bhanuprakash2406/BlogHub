import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getBlogStatistics } from "../../services/adminService";
import "../../styles/admin-statistics.css";
import "../../styles/loading.css";

function AdminStatistics() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const data = await getBlogStatistics();
                setStats(data);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load statistics"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) {
        return (
            <div className="loading-message">
                Loading Statistics...
            </div>
        );
    }

    if (error) {
        return (
            <div className="admin-statistics">
                <p className="statistics-error">{error}</p>
            </div>
        );
    }

    const cards = [
        {
            title: "Total Blogs",
            value: stats.totalBlogs ?? 0,
            icon: "📝",
            color: "blue"
        },
        {
            title: "Total Users",
            value: stats.totalUsers ?? 0,
            icon: "👥",
            color: "green"
        },
        {
            title: "Recent Blogs",
            value: stats.recentBlogs?.length ?? 0,
            icon: "🕒",
            color: "purple"
        }
    ];

    return (
        <div className="admin-statistics">

            {/* Header */}
            <div className="statistics-header">
                <div>
                    <h1>BlogHub Statistics</h1>
                    <p>Overview of your platform activity.</p>
                </div>
            </div>

            {/* Statistics Cards */}
            <div className="statistics-grid">

                {cards.map((card) => (
                    <div
                        className="statistics-card"
                        key={card.title}
                    >
                        <div className={`statistics-icon ${card.color}`}>
                            {card.icon}
                        </div>

                        <div>
                            <h3>{card.title}</h3>
                            <h2>{card.value}</h2>
                        </div>
                    </div>
                ))}

            </div>

            {/* Recent Blogs */}
            <section className="recent-blogs-section">

                <div className="recent-blogs-header">
                    <h2>Recent Blogs</h2>
                    <Link to="/admin/blogs">
                        View All Blogs →
                    </Link>
                </div>

                {stats.recentBlogs?.length > 0 ? (
                    <div className="recent-blogs-list">

                        {stats.recentBlogs.map((blog) => (
                            <div
                                className="recent-blog-item"
                                key={blog._id}
                            >
                                <div className="recent-blog-info">
                                    <h3>{blog.title}</h3>

                                    <p>
                                        By {blog.author?.name || "Unknown Author"}
                                    </p>

                                    {blog.createdAt && (
                                        <span>
                                            {new Date(
                                                blog.createdAt
                                            ).toLocaleDateString("en-IN", {
                                                day: "numeric",
                                                month: "short",
                                                year: "numeric"
                                            })}
                                        </span>
                                    )}
                                </div>

                                <Link to={`/blogs/${blog._id}`}>
                                    View Blog →
                                </Link>
                            </div>
                        ))}

                    </div>
                ) : (
                    <p className="no-recent-blogs">
                        No recent blogs available.
                    </p>
                )}

            </section>

        </div>
    );
}

export default AdminStatistics;
