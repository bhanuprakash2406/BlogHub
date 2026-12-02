import { useEffect, useState } from "react";
import { updateProfile, deleteProfile } from "../services/authService";
import { getViewUser, deleteUser } from "../services/adminService";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/profile.css";
import "../styles/loading.css";

function Profile() {
    const navigate = useNavigate();
    const { id } = useParams();

    const { user, setUser } = useAuth();

    const [userId, setUserId] = useState("");
    const [formData, setFormData] = useState({
        name: "",
        email: ""
    });

    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const isAdminView = Boolean(id);

    // Fetch Profile
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                setLoading(true);
                if (isAdminView) {
                    const data = await getViewUser(id);
                    setUserId(data.user._id);
                    setFormData({
                        name: data.user.name || "",
                        email: data.user.email || ""
                    });
                } else {
                    if (!user) {
                        setError("User information not available");
                        return;
                    }
                    setUserId(user._id);
                    setFormData({
                        name: user.name || "",
                        email: user.email || ""
                    });
                }
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load profile"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [id, user]);

    // Handle Input Changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Update Profile
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setUpdating(true);
            setError("");
            setMessage("");

            const data = await updateProfile(userId, formData);

            if (!isAdminView && data.user) {
                setUser(data.user);
            }

            setMessage("Profile updated successfully");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Profile update failed"
            );
        } finally {
            setUpdating(false);
        }
    };

    // Delete Profile
    const handleDeleteAccount = async () => {
        const confirmed = window.confirm(
            "Are you sure? This account and its blogs may be permanently deleted."
        );

        if (!confirmed) return;

        try {
            setDeleting(true);
            setError("");

            if (isAdminView) {
                await deleteUser(id);
                navigate("/admin/users");
            } else {
                await deleteProfile();

                localStorage.removeItem("user");
                setUser(null);

                navigate("/register");
            }
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to delete account"
            );
        } finally {
            setDeleting(false);
        }
    };

    if (loading) {
        return (
            <div className="loading-message">
                Loading Profile...
            </div>
        );
    }

    return (
        <div className="profile-container">

            <div className="profile-card">

                {/* Profile Header */}
                <div className="profile-header">
                    <div className="profile-avatar">
                        {formData.name.charAt(0).toUpperCase() || "U"}
                    </div>

                    <h1>
                        {isAdminView ? "User Details" : "My Profile"}
                    </h1>

                    <p>
                        {isAdminView
                            ? "View and manage user information"
                            : "Manage your personal account information"}
                    </p>
                </div>

                {/* Profile Form */}
                <form
                    className="profile-form"
                    onSubmit={handleSubmit}
                >

                    <div className="profile-form-group">
                        <label htmlFor="name">Full Name</label>

                        <input
                            id="name"
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your name"
                            required
                        />
                    </div>

                    <div className="profile-form-group">
                        <label htmlFor="email">Email Address</label>

                        <input
                            id="email"
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    {/* Messages */}
                    {message && (
                        <p className="profile-success">
                            {message}
                        </p>
                    )}

                    {error && (
                        <p className="profile-error">
                            {error}
                        </p>
                    )}

                    {/* Actions */}
                    <div className="profile-actions">

                        <button
                            type="submit"
                            disabled={updating || !userId}
                        >
                            {updating
                                ? "Updating..."
                                : "Update Profile"}
                        </button>

                        <button
                            type="button"
                            className="delete-account-btn"
                            onClick={handleDeleteAccount}
                            disabled={deleting}
                        >
                            {deleting
                                ? "Deleting..."
                                : isAdminView
                                    ? "Delete User"
                                    : "Delete My Account"}
                        </button>

                    </div>

                    {isAdminView && (
                        <button
                            type="button"
                            className="profile-back-btn"
                            onClick={() => navigate("/admin/users")}
                        >
                            Back to Users
                        </button>
                    )}

                </form>

            </div>
        </div>
    );
}

export default Profile;
