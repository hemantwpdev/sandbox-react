import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Spinner from "react-bootstrap/Spinner";

const ProtectedRoute = ({ children }) => {
    const { isAuthenticated, authLoading } = useAuth();

    if (authLoading) {
        return (
            <div className="d-flex justify-content-center mt-5">
                <Spinner animation="border" />
            </div>
        );
    }

    return isAuthenticated ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;