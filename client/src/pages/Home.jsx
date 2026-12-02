import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllBlogs } from "../services/blogService";
import "../styles/home.css";
import "../styles/loading.css";

function Home() {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const data = await getAllBlogs();
                setBlogs((data.blogs || []).slice(0, 3));
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load latest blogs"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchBlogs();
    }, []);

    return (
        <div className="home-container">

            {/* Hero Section */}
            <section className="hero-section">
                <h1>Welcome to BlogHub</h1>

                <p>
                    Discover new ideas, share your knowledge,
                    and connect with readers around the world.
                </p>

                <div className="hero-buttons">
                    <Link to="/blogs" className="home-btn primary-btn">
                        Explore Blogs
                    </Link>

                    <Link to="/create-blog" className="home-btn secondary-btn">
                        Start Writing
                    </Link>
                </div>
            </section>

            {/* Latest Blogs */}
            <section className="latest-section">
                <div className="section-header">
                    <h2>Latest Blogs</h2>
                    <Link to="/blogs">View All Blogs →</Link>
                </div>

                {loading &&
                    <div className="loading-message">
                        Loading Page...
                    </div>
                }

                {error && <p className="home-error">{error}</p>}

                {!loading && !error && blogs.length === 0 && (
                    <p>No blogs available yet.</p>
                )}

                <div className="home-blogs-grid">
                    {blogs.map((blog) => (
                        <article className="home-blog-card" key={blog._id}>

                            {blog.image && (
                                <img
                                    src={`${import.meta.env.VITE_API_URL}/uploads/${blog.image}`}
                                    alt={blog.title}
                                />
                            )}

                            <div className="home-blog-content">
                                <span className="blog-category">
                                    {blog.category}
                                </span>

                                <h3>{blog.title}</h3>

                                <p>
                                    {blog.excerpt ||
                                        blog.content?.slice(0, 120)}
                                </p>

                                <Link to={`/blogs/${blog._id}`}>
                                    Read More →
                                </Link>
                            </div>

                        </article>
                    ))}
                </div>
            </section>

        </div>
    );
}

export default Home;
