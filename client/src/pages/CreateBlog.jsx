import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createBlog } from "../services/blogService";
import "../styles/create-blog.css";

function CreateBlog() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        content: "",
        category: "",
        excerpt: ""
    });

    const [image, setImage] = useState(null);
    const [error, setError] = useState("");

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

            await createBlog(blogData);
            navigate("/blogs");
        } catch (error) {
            setError(
                error.response?.data?.message || "Failed to create blog"
            );
        }
    };

    return (
        <div className="create-blog-container">
            <form className="create-blog-form" onSubmit={handleSubmit}>
                <h2>Create Blog</h2>

                <input
                    name="title"
                    placeholder="Blog title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                />

                <input
                    name="category"
                    placeholder="Category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                />

                <textarea
                    name="excerpt"
                    placeholder="Short description"
                    value={formData.excerpt}
                    onChange={handleChange}
                />

                <textarea
                    name="content"
                    placeholder="Write your blog..."
                    value={formData.content}
                    onChange={handleChange}
                    required
                    rows="8"
                />

                <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) => setImage(e.target.files[0])}
                />

                <button type="submit">Publish Blog</button>

                {error && <p className="create-blog-error">{error}</p>}
            </form>
        </div>
    );
}

export default CreateBlog;