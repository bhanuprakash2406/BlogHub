import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getSingleBlog } from "../services/blogService";
import "../styles/blog-details.css";
import "../styles/loading.css";

function BlogDetails() {
    const { id } = useParams();

    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBlog = async () => {
            setLoading(true);
            setError("");

            try {
                const data = await getSingleBlog(id);
                setBlog(data.blog);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load blog"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchBlog();
    }, [id]);

    if (loading) {
        return (
            <div className="loading-message">
                Loading blog...
            </div>
        );
    }

    if (error) {
        return (
            <div className="details-message details-error">
                {error}
                <Link to="/blogs">Back to Blogs</Link>
            </div>
        );
    }

    if (!blog) {
        return (
            <div className="details-message">
                Blog not found.
                <Link to="/blogs">Back to Blogs</Link>
            </div>
        );
    }

    return (
        <div className="blog-details-container">

            {/* Back Navigation */}
            <Link to="/blogs" className="back-link">
                ← Back to Blogs
            </Link>

            <article className="blog-details">

                {/* Category */}
                <span className="details-category">
                    {blog.category || "General"}
                </span>

                {/* Title */}
                <h1>{blog.title}</h1>

                {/* Author Information */}
                <div className="blog-author">
                    <span>
                        By {blog.author?.name || "Unknown Author"}
                    </span>

                    {blog.createdAt && (
                        <span>
                            {new Date(blog.createdAt).toLocaleDateString(
                                "en-IN",
                                {
                                    day: "numeric",
                                    month: "long",
                                    year: "numeric"
                                }
                            )}
                        </span>
                    )}
                </div>

                {/* Featured Image */}
                {blog.image && (
                    <img
                        src={`${import.meta.env.VITE_API_URL}/uploads/${blog.image}`}
                        alt={blog.title}
                        className="details-image"
                    />
                )}

                {/* Blog Content */}
                <div className="blog-content">
                    {blog.content}
                </div>

            </article>
        </div>
    );
}

export default BlogDetails;
