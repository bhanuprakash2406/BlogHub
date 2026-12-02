import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getSingleBlog, updateBlog } from "../services/blogService";
import "../styles/create-blog.css";
import "../styles/loading.css";

function EditBlog() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        content: "",
        category: "",
        excerpt: ""
    });

    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const data = await getSingleBlog(id);
                const blog = data.blog;

                setFormData({
                    title: blog.title || "",
                    content: blog.content || "",
                    category: blog.category || "",
                    excerpt: blog.excerpt || ""
                });
            } catch (error) {
                setError(error.response?.data?.message || "Failed to load blog");
            } finally {
                setLoading(false);
            }
        };

        fetchBlog();
    }, [id]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const blogData = new FormData();

            Object.entries(formData).forEach(([key, value]) => {
                blogData.append(key, value);
            });

            if (image) {
                blogData.append("image", image);
            }

            await updateBlog(id, blogData);
            navigate("/blogs");
        } catch (error) {
            setError(error.response?.data?.message || "Failed to update blog");
        }
    };

    if (loading) {
        return (
            <div className="loading-message">
                Loading blog...
            </div>
        );
    }

    return (
        <div className="create-blog-container">
            <form className="create-blog-form" onSubmit={handleSubmit}>
                <h2>Edit Blog</h2>

                <input
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Blog title"
                    required
                />

                <input
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    placeholder="Category"
                    required
                />

                <textarea
                    name="excerpt"
                    value={formData.excerpt}
                    onChange={handleChange}
                    placeholder="Short description"
                />

                <textarea
                    name="content"
                    value={formData.content}
                    onChange={handleChange}
                    placeholder="Blog content"
                    rows="8"
                    required
                />

                <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) => setImage(e.target.files[0])}
                />

                <button type="submit">Update Blog</button>

                {error && <p className="create-blog-error">{error}</p>}
            </form>
        </div>
    );
}

export default EditBlog;