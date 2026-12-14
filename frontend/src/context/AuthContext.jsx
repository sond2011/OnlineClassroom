
import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);

    const [token, setToken] = useState(
        () => localStorage.getItem("token")
    );

    const [loading, setLoading] = useState(true);

    // Kiểm tra phiên đăng nhập khi tải ứng dụng
    useEffect(() => {
        const checkAuth = async () => {
            if (!token) {
                setUser(null);
                setLoading(false);
                return;
            }

            try {
                const response = await api.get("/auth/me");
                setUser(response.data.user);
            } catch (error) {
                localStorage.removeItem("token");
                localStorage.removeItem("user");

                setToken(null);
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        checkAuth();
    }, [token]);

    // Lắng nghe sự kiện tự động đăng xuất từ api.js
    useEffect(() => {
        const handleUnauthorized = () => {
            setToken(null);
            setUser(null);
            setLoading(false);
        };

        window.addEventListener("auth:logout", handleUnauthorized);

        return () => {
            window.removeEventListener(
                "auth:logout",
                handleUnauthorized
            );
        };
    }, []);

    // Đăng nhập
    const login = (newToken, userData) => {
        localStorage.setItem("token", newToken);
        localStorage.setItem("user", JSON.stringify(userData));

        setToken(newToken);
        setUser(userData);
    };

    // Đăng xuất
    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

// Hook sử dụng AuthContext
export function useAuth() {
    return useContext(AuthContext);
}
