
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRoles }) {
    const token = localStorage.getItem("token");
    const userString = localStorage.getItem("user");

    // Chưa đăng nhập
    if (!token || !userString) {
        return <Navigate to="/login" replace />;
    }

    let user;

    try {
        user = JSON.parse(userString);
    } catch (error) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        return <Navigate to="/login" replace />;
    }

    // Kiểm tra quyền truy cập
    if (!allowedRoles.includes(user.role)) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

export default ProtectedRoute;
