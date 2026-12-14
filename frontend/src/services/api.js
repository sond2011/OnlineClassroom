
import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5000/api",
    headers: {
        "Content-Type": "application/json"
    }
});

// Tự động gửi JWT trong mỗi request
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// Xử lý khi Backend trả về lỗi
api.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error.response?.status;
        const hasToken = Boolean(
            error.config?.headers?.Authorization
        );

        // Token không hợp lệ hoặc đã hết hạn
        if (status === 401 && hasToken) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");

            window.dispatchEvent(new Event("auth:logout"));
        }

        return Promise.reject(error);
    }
);

export default api;
