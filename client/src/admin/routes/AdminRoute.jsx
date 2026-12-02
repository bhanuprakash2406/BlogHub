import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const AdminRoute = () => {
    const { user, loading } = useAuth();

    if (loading) return <p>Loading...</p>;

    return user?.role === "admin"
        ? <Outlet />
        : <Navigate to="/login" replace />;
};

export default AdminRoute;
