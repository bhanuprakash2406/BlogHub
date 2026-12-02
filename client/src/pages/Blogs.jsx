import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllBlogs } from "../services/blogService";
import "../styles/blogs.css";
import "../styles/loading.css";

function Blogs() {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const data = await getAllBlogs();
                setBlogs(data.blogs || []);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load blogs"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchBlogs();
    }, []);

    if (loading) {
        return (
            <div className="loading-message">
                Loading blogs...
            </div>
        );
    }

    if (error) {
        return (
            <div className="blog-message blog-error">
                {error}
            </div>
        );
    }

    return (
        <div className="blogs-container">

            {/* Page Header */}
            <div className="blogs-header">
                <h1>Explore Blogs</h1>
                <p>
                    Discover interesting articles, ideas and stories
                    from our community.
                </p>
            </div>

            {/* Blog Count */}
            <div className="blogs-info">
                <h2>All Blogs</h2>
                <span>{blogs.length} Articles</span>
            </div>

            {/* Empty State */}
            {blogs.length === 0 ? (
                <div className="blogs-empty">
                    <h2>No Blogs Found</h2>
                    <p>Be the first to share your ideas with the world.</p>
                    <Link to="/create-blog">Create a Blog</Link>
                </div>
            ) : (

                /* Blog Grid */
                <div className="blogs-grid">

                    {blogs.map((blog) => (
                        <article className="blog-card" key={blog._id}>

                            {blog.image && (
                                <img
                                    className="blog-image"
                                    src={`${import.meta.env.VITE_API_URL}/uploads/${blog.image}`}
                                    alt={blog.title}
                                />
                            )}

                            <div className="blog-card-content">

                                <span className="blog-category">
                                    {blog.category || "General"}
                                </span>

                                <h2>{blog.title}</h2>

                                <p>
                                    {blog.excerpt ||
                                        blog.content?.slice(0, 120)}
                                    {blog.content?.length > 120 ? "..." : ""}
                                </p>

                                <Link
                                    className="blog-read-more"
                                    to={`/blogs/${blog._id}`}
                                >
                                    Read More →
                                </Link>

                            </div>
                        </article>
                    ))}

                </div>
            )}
        </div>
    );
}

export default Blogs;
