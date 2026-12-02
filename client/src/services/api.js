import axios from "axios";

const api = axios.create({
    baseURL: "https://api.bloghub.qd.je/api",
    withCredentials: true
});

export default api;
