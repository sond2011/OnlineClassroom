
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children, allowedRoles }) {
    const { user, loading } = useAuth();

    // Đang kiểm tra trạng thái đăng nhập
    if (loading) {
        return <p>Đang kiểm tra đăng nhập...</p>;
    }

    // Chưa đăng nhập
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // Không có quyền truy cập
    if (!allowedRoles.includes(user.role)) {
        return <Navigate to="/" replace />;
    }

    // Được phép truy cập
    return children;
}

export default ProtectedRoute;
