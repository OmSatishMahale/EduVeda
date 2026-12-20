
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {

    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="navbar">

            <Link to="/" className="navbar-brand">
                EduVeda
            </Link>

            <div className="navbar-links">

                {isAuthenticated ? (
                    <>
                        <Link to="/dashboard">
                            Dashboard
                        </Link>
                        <Link to="/resources">
                            Learning Resources
                        </Link>

                        {user?.role === "ADMIN" && (
                            <Link to="/admin">
                                Admin Dashboard
                            </Link>
                        )}

                        <span className="navbar-user">
                            Hello, {user?.name}
                        </span>

                        <button
                            className="logout-button"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}

            </div>

        </nav>
    );
};

export default Navbar;
