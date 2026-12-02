import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteBlog } from "../../services/blogService";
import { getAllBlogsAdmin } from "../../services/adminService";
import "../../styles/admin-blogs.css";
import "../../styles/loading.css";

function AdminBlogs() {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deletingId, setDeletingId] = useState(null);

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const data = await getAllBlogsAdmin();
                setBlogs(data.blogs || []);
            } catch (error) {
                setError(error.response?.data?.message || "Failed to load blogs");
            } finally {
                setLoading(false);
            }
        };

        fetchBlogs();
    }, []);

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this blog?"
        );

        if (!confirmed) return;

        try {
            setDeletingId(id);
            setError("");
            await deleteBlog(id);
            setBlogs((previous) =>
                previous.filter((blog) => blog._id !== id)
            );
        } catch (error) {
            setError(error.response?.data?.message || "Failed to delete blog");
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
        <div className="admin-blogs-container">

            {/* Header */}
            <div className="admin-blogs-header">
                <div>
                    <h1>Manage Blogs</h1>
                    <p>View and manage all published blogs.</p>
                </div>

                <span className="admin-blogs-count">
                    {blogs.length} Blogs
                </span>
            </div>

            {/* Error Message */}
            {error && (
                <p className="admin-blogs-error">
                    {error}
                </p>
            )}

            {/* Empty State */}
            {blogs.length === 0 && !error && (
                <div className="admin-blogs-empty">
                    <h2>No Blogs Found</h2>
                    <p>There are currently no blogs to manage.</p>
                </div>
            )}

            {/* Blog Grid */}
            <div className="admin-blogs-grid">

                {blogs.map((blog) => (
                    <article
                        className="admin-blog-card"
                        key={blog._id}
                    >

                        {/* Blog Image */}
                        {blog.image ? (
                            <img
                                src={`${import.meta.env.VITE_API_URL}/uploads/${blog.image}`}
                                alt={blog.title}
                                className="admin-blog-image"
                            />
                        ) : (
                            <div className="admin-blog-placeholder">
                                No Image Available
                            </div>
                        )}

                        {/* Blog Content */}
                        <div className="admin-blog-content">

                            <span className="admin-blog-category">
                                {blog.category || "General"}
                            </span>

                            <h2>{blog.title}</h2>

                            <p className="admin-blog-author">
                                Author: {blog.author?.name || "Unknown"}
                            </p>

                            <p className="admin-blog-description">
                                {blog.excerpt ||
                                    blog.content?.slice(0, 110)}
                            </p>

                            {/* Actions */}
                            <div className="admin-blog-actions">

                                <Link
                                    to={`/blogs/${blog._id}`}
                                    className="admin-view-btn"
                                >
                                    View
                                </Link>

                                <Link
                                    to={`/blogs/edit/${blog._id}`}
                                    className="admin-edit-btn"
                                >
                                    Edit
                                </Link>

                                <button
                                    className="admin-delete-btn"
                                    onClick={() => handleDelete(blog._id)}
                                    disabled={deletingId === blog._id}
                                >
                                    {deletingId === blog._id
                                        ? "Deleting..."
                                        : "Delete"}
                                </button>

                            </div>

                        </div>
                    </article>
                ))}

            </div>
        </div>
    );
}

export default AdminBlogs;