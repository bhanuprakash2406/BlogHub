import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { logoutUser } from "../services/authService";
import "../styles/navbar.css";

function Navbar() {
    const { user, setUser } = useAuth();
    const navigate = useNavigate();

    const [menuOpen, setMenuOpen] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);

    const isAdmin = user?.role === "admin";

    const closeMenu = () => {
        setMenuOpen(false);
    };

    const handleLogout = async () => {
        try {
            setLoggingOut(true);

            await logoutUser();

            localStorage.removeItem("user");
            setUser(null);

            closeMenu();
            navigate("/login");
        } catch (error) {
            console.error("Logout failed:", error);
        } finally {
            setLoggingOut(false);
        }
    };

    const getNavClass = ({ isActive }) =>
        isActive ? "nav-link active" : "nav-link";

    return (
        <nav className="navbar">

            {/* Logo */}
            <Link to="/" className="logo" onClick={closeMenu}>
                BlogHub
            </Link>

            {/* Mobile Menu Button */}
            <button
                className="menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation"
                aria-expanded={menuOpen}
            >
                {menuOpen ? "✕" : "☰"}
            </button>

            {/* Navigation Links */}
            <div className={`nav-links ${menuOpen ? "show" : ""}`}>

                <NavLink to="/" className={getNavClass} onClick={closeMenu}>
                    Home
                </NavLink>

                <NavLink to="/blogs" className={getNavClass} onClick={closeMenu}>
                    Blogs
                </NavLink>

                {isAdmin ? (
                    <>
                        <NavLink
                            to="/admin/dashboard"
                            className={getNavClass}
                            onClick={closeMenu}
                        >
                            Dashboard
                        </NavLink>

                        <NavLink
                            to="/admin/users"
                            className={getNavClass}
                            onClick={closeMenu}
                        >
                            Users
                        </NavLink>

                        <NavLink
                            to="/admin/blogs"
                            className={getNavClass}
                            onClick={closeMenu}
                        >
                            Manage Blogs
                        </NavLink>

                        <NavLink
                            to="/admin/statistics"
                            className={getNavClass}
                            onClick={closeMenu}
                        >
                            Statistics
                        </NavLink>
                    </>
                ) : user ? (
                    <>
                        <NavLink
                            to="/dashboard"
                            className={getNavClass}
                            onClick={closeMenu}
                        >
                            Dashboard
                        </NavLink>

                        <NavLink
                            to="/my-blogs"
                            className={getNavClass}
                            onClick={closeMenu}
                        >
                            My Blogs
                        </NavLink>

                        <NavLink
                            to="/profile"
                            className={getNavClass}
                            onClick={closeMenu}
                        >
                            Profile
                        </NavLink>
                    </>
                ) : (
                    <>
                        <NavLink
                            to="/login"
                            className={getNavClass}
                            onClick={closeMenu}
                        >
                            Login
                        </NavLink>

                        <Link
                            to="/register"
                            className="register-btn"
                            onClick={closeMenu}
                        >
                            Register
                        </Link>
                    </>
                )}

                {user && (
                    <button
                        className="logout-btn"
                        onClick={handleLogout}
                        disabled={loggingOut}
                    >
                        {loggingOut ? "Logging out..." : "Logout"}
                    </button>
                )}

            </div>
        </nav>
    );
}

export default Navbar;
