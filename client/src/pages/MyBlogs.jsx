import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyBlogs, deleteBlog } from "../services/blogService";
import "../styles/my-blogs.css";
import "../styles/loading.css";

function MyBlogs() {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deletingId, setDeletingId] = useState(null);

    // Fetch logged-in user's blogs
    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const data = await getMyBlogs();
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

    // Delete blog
    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this blog?"
        );

        if (!confirmed) return;

        try {
            setDeletingId(id);
            setError("");

            await deleteBlog(id);

            setBlogs((previousBlogs) =>
                previousBlogs.filter((blog) => blog._id !== id)
            );
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to delete blog"
            );
        } finally {
            setDeletingId(null);
        }
    };

    if (loading) {
        return (
            <div className="loading-message">
                Loading blogs...
            </div>
        );
    }

    return (
        <div className="my-blogs-container">

            {/* Header */}
            <div className="my-blogs-header">
                <h1>My Blogs</h1>

                <Link to="/create-blog">
                    + Create New Blog
                </Link>
            </div>

            {/* Error */}
            {error && (
                <p className="my-blogs-error">{error}</p>
            )}

            {/* Empty State */}
            {blogs.length === 0 && !error && (
                <div className="empty-blogs">
                    <h2>No blogs yet!</h2>
                    <p>You haven't created any blogs yet.</p>

                    <Link to="/create-blog">
                        Create Your First Blog
                    </Link>
                </div>
            )}

            {/* Blog Cards */}
            <div className="my-blogs-grid">

                {blogs.map((blog) => (
                    <div className="my-blog-card" key={blog._id}>

                        {blog.image && (
                            <img
                                 src={`${import.meta.env.VITE_API_URL}/uploads/${blog.image}`}
                                alt={blog.title}
                            />
                        )}

                        <h2>{blog.title}</h2>

                        <span className="my-blog-category">
                            {blog.category}
                        </span>

                        <p>
                            {blog.excerpt ||
                                blog.content?.slice(0, 100)}
                        </p>

                        <div className="my-blog-actions">

                            <Link to={`/blogs/edit/${blog._id}`}>
                                Edit
                            </Link>

                            <button
                                onClick={() => handleDelete(blog._id)}
                                disabled={deletingId === blog._id}
                            >
                                {deletingId === blog._id
                                    ? "Deleting..."
                                    : "Delete"}
                            </button>

                        </div>
                    </div>
                ))}

            </div>
        </div>
    );
}

export default MyBlogs;
