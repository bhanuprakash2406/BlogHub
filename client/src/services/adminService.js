import api from "./api";

export const getAllUsers = async () => {
    const response = await api.get("/admin/users");
    return response.data;
};

export const getViewUser = async (id) => {
    const response = await api.get(`/admin/profile/${id}`);
    return response.data;
};

export const getAllBlogsAdmin = async () => {
    const response = await api.get("/blogs");
    return response.data;
};

export const getBlogStatistics = async () => {
    const response = await api.get("/admin/statistics");
    return response.data;
};

export const deleteUser = async (id) => {
    const response = await api.delete(`/admin/users/${id}`);
    return response.data;
};