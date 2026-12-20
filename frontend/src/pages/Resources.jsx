import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

const Resources = () => {
    const [resources, setResources] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchResources = async () => {
            try {
                const response = await API.get("/resources");
                setResources(response.data.resources);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load learning resources."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchResources();
    }, []);

    if (loading) {
        return <div className="page-container">Loading resources...</div>;
    }

    if (error) {
        return <div className="page-container error-message">{error}</div>;
    }

    return (
        <div className="page-container">
            <div className="page-heading">
                <h1>Learning Resources</h1>
                <p>Explore educational materials and improve your skills.</p>
            </div>

            {resources.length === 0 ? (
                <div className="dashboard-card">
                    <h3>No resources available</h3>
                    <p>Check back later for new learning materials.</p>
                </div>
            ) : (
                <div className="dashboard-grid">
                    {resources.map((resource) => (
                        <div className="dashboard-card" key={resource._id}>
                            <h3>{resource.title}</h3>

                            <p>{resource.description}</p>

                            <p>
                                <strong>Subject:</strong> {resource.subject}
                            </p>

                            <p>
                                <strong>Difficulty:</strong>{" "}
                                {resource.difficulty}
                            </p>

                            <a
                                href={resource.resourceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="resource-link"
                            >
                                Explore Resource →
                            </a>
                        </div>
                    ))}
                </div>
            )}

            <Link to="/dashboard" className="back-link">
                ← Back to Dashboard
            </Link>
        </div>
    );
};

export default Resources;