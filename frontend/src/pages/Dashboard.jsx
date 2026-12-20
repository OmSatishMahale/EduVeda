
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
    const { user } = useAuth();

    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await API.get("/users/profile");
                setProfile(response.data.user);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load your profile."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    if (loading) {
        return <div className="page-message">Loading dashboard...</div>;
    }

    if (error) {
        return <div className="error-message">{error}</div>;
    }

    return (
        <div className="dashboard-container">

            <div className="dashboard-welcome">
                <h1>Welcome to EduVeda, {profile?.name || user?.name}!</h1>
                <p>Your learning journey starts here.</p>
            </div>

            <div className="dashboard-grid">

                <div className="dashboard-card">
                    <h3>My Profile</h3>
                    <p><strong>Name:</strong> {profile?.name}</p>
                    <p><strong>Email:</strong> {profile?.email}</p>
                    <p><strong>Role:</strong> {profile?.role}</p>
                </div>

                <div className="dashboard-card">
                    <h3>Learning Resources</h3>
                    <p>
                        Explore educational resources and learning materials.
                    </p>

                    <Link to="/resources" className="resource-link">
                        Browse Resources →
                    </Link>
                </div>

                <div className="dashboard-card">
                    <h3>My Learning</h3>
                    <p>Your learning activity will appear here.</p>
                    <span className="coming-soon">Coming next</span>
                </div>

            </div>

        </div>
    );
};

export default Dashboard;
