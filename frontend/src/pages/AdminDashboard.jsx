
import { useEffect, useState } from "react";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

const AdminDashboard = () => {
    const { user } = useAuth();

    const [adminData, setAdminData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Resource management states
    const [resources, setResources] = useState([]);
    const [resourceLoading, setResourceLoading] = useState(true);
    const [resourceError, setResourceError] = useState("");
    const [message, setMessage] = useState("");
    const [saving, setSaving] = useState(false);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        subject: "",
        difficulty: "Beginner",
        resourceUrl: ""
    });

    // Fetch admin dashboard information
    useEffect(() => {
        const fetchAdminData = async () => {
            try {
                const response = await API.get("/users/admin");
                setAdminData(response.data);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load admin dashboard."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchAdminData();
    }, []);

    // Fetch educational resources
    const fetchResources = async () => {
        try {
            setResourceLoading(true);
            const response = await API.get("/resources");
            setResources(response.data.resources);
            setResourceError("");
        } catch (err) {
            setResourceError(
                err.response?.data?.message ||
                "Unable to load resources."
            );
        } finally {
            setResourceLoading(false);
        }
    };

    useEffect(() => {
        fetchResources();
    }, []);

    // Handle form input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Create a new resource
    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setResourceError("");

        try {
            setSaving(true);

            const response = await API.post("/resources", formData);

            setMessage(response.data.message);

            setFormData({
                title: "",
                description: "",
                subject: "",
                difficulty: "Beginner",
                resourceUrl: ""
            });

            await fetchResources();

        } catch (err) {
            setResourceError(
                err.response?.data?.message ||
                "Failed to create resource."
            );
        } finally {
            setSaving(false);
        }
    };

    // Delete a resource
    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this resource?"
        );

        if (!confirmed) return;

        setMessage("");
        setResourceError("");

        try {
            const response = await API.delete(`/resources/${id}`);

            setMessage(response.data.message);

            await fetchResources();

        } catch (err) {
            setResourceError(
                err.response?.data?.message ||
                "Failed to delete resource."
            );
        }
    };

    if (loading) {
        return <div className="page-message">Loading admin dashboard...</div>;
    }

    if (error) {
        return <div className="error-message">{error}</div>;
    }

    return (
        <div className="dashboard-container">

            <div className="dashboard-welcome">
                <h1>Admin Dashboard</h1>
                <p>Welcome back, {user?.name}!</p>
            </div>

            {/* Admin information */}
            <div className="dashboard-grid">

                <div className="dashboard-card">
                    <h3>Administrator Profile</h3>
                    <p><strong>Name:</strong> {user?.name}</p>
                    <p><strong>Email:</strong> {user?.email}</p>
                    <p><strong>Role:</strong> ADMIN</p>
                </div>

                <div className="dashboard-card">
                    <h3>System Access</h3>
                    <p>{adminData?.message}</p>
                    <span className="status-active">Authorized</span>
                </div>

            </div>

            {/* Resource creation form */}
            <section className="dashboard-section">
                <h2>Add Learning Resource</h2>

                <form className="resource-form" onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="title"
                        placeholder="Resource Title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="description"
                        placeholder="Resource Description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="subject"
                        placeholder="Subject (e.g. Java, Python)"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                    />

                    <select
                        name="difficulty"
                        value={formData.difficulty}
                        onChange={handleChange}
                    >
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                    </select>

                    <input
                        type="url"
                        name="resourceUrl"
                        placeholder="Resource URL (https://...)"
                        value={formData.resourceUrl}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit" disabled={saving}>
                        {saving ? "Adding Resource..." : "Add Resource"}
                    </button>

                </form>

                {message && (
                    <p className="success-message">{message}</p>
                )}

                {resourceError && (
                    <p className="error-message">{resourceError}</p>
                )}
            </section>

            {/* Existing resource management */}
            <section className="dashboard-section">
                <h2>Manage Learning Resources</h2>

                {resourceLoading ? (
                    <p>Loading resources...</p>
                ) : resources.length === 0 ? (
                    <p>No learning resources available.</p>
                ) : (
                    <div className="dashboard-grid">
                        {resources.map((resource) => (
                            <div
                                className="dashboard-card"
                                key={resource._id}
                            >
                                <h3>{resource.title}</h3>

                                <p>{resource.description}</p>

                                <p>
                                    <strong>Subject:</strong>{" "}
                                    {resource.subject}
                                </p>

                                <p>
                                    <strong>Difficulty:</strong>{" "}
                                    {resource.difficulty}
                                </p>

                                <button
                                    type="button"
                                    className="logout-button"
                                    onClick={() => handleDelete(resource._id)}
                                >
                                    Delete Resource
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </section>

        </div>
    );
};

export default AdminDashboard;
