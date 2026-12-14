
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function GuestRoute({ children }) {
    const { user, loading } = useAuth();

    // Đang kiểm tra phiên đăng nhập
    if (loading) {
        return <p>Đang kiểm tra đăng nhập...</p>;
    }

    // Nếu đã đăng nhập, chuyển đến Dashboard tương ứng
    if (user) {
        if (user.role === "admin") {
            return <Navigate to="/admin" replace />;
        }

        if (user.role === "teacher") {
            return <Navigate to="/teacher" replace />;
        }

        return <Navigate to="/student" replace />;
    }

    // Chưa đăng nhập thì được phép truy cập
    return children;
}

export default GuestRoute;
