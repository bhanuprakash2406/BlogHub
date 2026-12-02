import api from "./api";

export const getAllBlogs = async () => {
    const response = await api.get("/blogs");
    return response.data;
};

export const getSingleBlog = async (id) => {
    const response = await api.get(`/blogs/${id}`);
    return response.data;
};

export const createBlog = async (blogData) => {
    const response = await api.post("/blogs", blogData, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    });

    return response.data;
};

export const updateBlog = async (id, blogData) => {
    const response = await api.put(`/blogs/${id}`, blogData, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    });

    return response.data;
};

export const getMyBlogs = async () => {
    const response = await api.get("/blogs/my");
    return response.data;
};

export const deleteBlog = async (id) => {
    const response = await api.delete(`/blogs/${id}`);
    return response.data;
};