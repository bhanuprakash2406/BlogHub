import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllUsers, deleteUser } from "../../services/adminService";
import { useAuth } from "../../context/AuthContext";
import "../../styles/admin-users.css";
import "../../styles/loading.css";

function AdminUsers() {
    const navigate = useNavigate();
    const { user: currentUser } = useAuth();

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("all");
    const [deletingId, setDeletingId] = useState(null);

    // Fetch All Users
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const data = await getAllUsers();
                setUsers(data.users || []);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load users"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    // Search and Role Filtering
    const filteredUsers = users.filter((item) => {
        const searchValue = search.toLowerCase();

        const matchesSearch =
            item.name?.toLowerCase().includes(searchValue) ||
            item.email?.toLowerCase().includes(searchValue);

        const matchesRole =
            roleFilter === "all" || item.role === roleFilter;

        return matchesSearch && matchesRole;
    });

    // Delete User
    const handleDelete = async (id) => {
        if (id === currentUser?._id) {
            setError("You cannot delete your own admin account here.");
            return;
        }

        const confirmed = window.confirm(
            "Are you sure you want to delete this user? Their blogs will also be deleted."
        );

        if (!confirmed) return;

        try {
            setDeletingId(id);
            setError("");

            await deleteUser(id);

            setUsers((previousUsers) =>
                previousUsers.filter((item) => item._id !== id)
            );
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to delete user"
            );
        } finally {
            setDeletingId(null);
        }
    };

    // View User Profile
    const handleView = (id) => {
        navigate(`/profile/${id}`);
    };

    if (loading) {
        return (
            <div className="loading-message">
                Loading Users...
            </div>
        );
    }

    return (
        <div className="admin-users-container">

            {/* Header */}
            <div className="admin-users-header">
                <div>
                    <h1>Manage Users</h1>
                    <p>View and manage registered BlogHub users.</p>
                </div>

                <span className="total-users">
                    {users.length} Total Users
                </span>
            </div>

            {/* Error */}
            {error && (
                <div className="admin-users-error">
                    {error}
                </div>
            )}

            {/* Search and Filter */}
            <div className="user-filters">

                <input
                    type="text"
                    placeholder="Search by name or email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={roleFilter}
                    onChange={(e) => setRoleFilter(e.target.value)}
                >
                    <option value="all">All Roles</option>
                    <option value="user">Users</option>
                    <option value="admin">Admins</option>
                </select>

            </div>

            {/* Users Table */}
            <div className="users-table-wrapper">

                <table className="users-table">

                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Joined</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {filteredUsers.map((item, index) => (
                            <tr key={item._id}>

                                <td>{index + 1}</td>

                                <td className="user-name">
                                    {item.name}
                                    {item._id === currentUser?._id && (
                                        <span className="you-label">
                                            You
                                        </span>
                                    )}
                                </td>

                                <td>{item.email}</td>

                                <td>
                                    <span className={`user-role ${item.role}`}>
                                        {item.role}
                                    </span>
                                </td>

                                <td>
                                    {item.createdAt
                                        ? new Date(
                                            item.createdAt
                                        ).toLocaleDateString("en-IN")
                                        : "N/A"}
                                </td>

                                <td>
                                    <div className="user-actions">

                                        <button
                                            className="view-user-btn"
                                            onClick={() => handleView(item._id)}
                                        >
                                            View
                                        </button>

                                        <button
                                            className="delete-user-btn"
                                            onClick={() => handleDelete(item._id)}
                                            disabled={
                                                item._id === currentUser?._id ||
                                                deletingId === item._id
                                            }
                                        >
                                            {deletingId === item._id
                                                ? "Deleting..."
                                                : "Delete"}
                                        </button>

                                    </div>
                                </td>

                            </tr>
                        ))}

                    </tbody>

                </table>

                {filteredUsers.length === 0 && (
                    <div className="no-users">
                        <h3>No matching users found</h3>
                        <p>Try changing your search or role filter.</p>
                    </div>
                )}

            </div>

        </div>
    );
}

export default AdminUsers;
