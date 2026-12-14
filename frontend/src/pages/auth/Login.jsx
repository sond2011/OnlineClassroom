
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    GraduationCap,
    Mail,
    Lock,
    Eye,
    EyeOff,
    LogIn
} from "lucide-react";

import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");

        const normalizedEmail = email.trim().toLowerCase();

        if (!normalizedEmail || !password) {
            setError("Vui lòng nhập email và mật khẩu!");
            return;
        }

        try {
            setLoading(true);

            const response = await api.post("/auth/login", {
                email: normalizedEmail,
                password
            });

            const { token, user } = response.data;

            // Lưu thông tin đăng nhập vào AuthContext
            login(token, user);

            // Điều hướng theo quyền người dùng
            if (user.role === "admin") {
                navigate("/admin", { replace: true });
            } else if (user.role === "teacher") {
                navigate("/teacher", { replace: true });
            } else {
                navigate("/student", { replace: true });
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Không thể kết nối đến máy chủ!"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>

                <div style={styles.logo}>
                    <div style={styles.logoIcon}>
                        <GraduationCap size={32} color="#ffffff" />
                    </div>

                    <h1 style={styles.title}>Online Classroom</h1>

                    <p style={styles.subtitle}>
                        Nền tảng học tập trực tuyến
                    </p>
                </div>

                <h2 style={styles.formTitle}>Đăng nhập</h2>

                <p style={styles.description}>
                    Chào mừng bạn quay trở lại!
                </p>

                {error && (
                    <div style={styles.error}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div style={styles.formGroup}>
                        <label style={styles.label}>Email</label>

                        <div style={styles.inputWrapper}>
                            <Mail size={19} style={styles.inputIcon} />

                            <input
                                type="email"
                                placeholder="Nhập địa chỉ email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                style={styles.input}
                                autoComplete="email"
                                disabled={loading}
                            />
                        </div>
                    </div>

                    <div style={styles.formGroup}>
                        <label style={styles.label}>Mật khẩu</label>

                        <div style={styles.inputWrapper}>
                            <Lock size={19} style={styles.inputIcon} />

                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Nhập mật khẩu"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                style={styles.input}
                                autoComplete="current-password"
                                disabled={loading}
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                style={styles.eyeButton}
                                disabled={loading}
                                aria-label="Hiện hoặc ẩn mật khẩu"
                            >
                                {showPassword
                                    ? <EyeOff size={19} />
                                    : <Eye size={19} />
                                }
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            ...styles.submitButton,
                            opacity: loading ? 0.7 : 1
                        }}
                    >
                        <LogIn size={19} />

                        {loading ? "Đang đăng nhập..." : "Đăng nhập"}
                    </button>

                </form>

                <div style={styles.footer}>
                    Chưa có tài khoản?
                    {" "}
                    <Link to="/register" style={styles.link}>
                        Đăng ký ngay
                    </Link>
                </div>

            </div>
        </div>
    );
}

const styles = {
    container: {
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        padding: "20px",
        boxSizing: "border-box",
        fontFamily: "Arial, sans-serif"
    },

    card: {
        width: "100%",
        maxWidth: "430px",
        background: "#ffffff",
        padding: "35px",
        borderRadius: "16px",
        boxShadow: "0 15px 40px rgba(0,0,0,0.15)",
        boxSizing: "border-box"
    },

    logo: {
        textAlign: "center",
        marginBottom: "30px"
    },

    logoIcon: {
        width: "65px",
        height: "65px",
        borderRadius: "16px",
        background: "#667eea",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        margin: "0 auto 15px"
    },

    title: {
        fontSize: "25px",
        color: "#333",
        margin: "0 0 8px"
    },

    subtitle: {
        color: "#888",
        fontSize: "14px",
        margin: 0
    },

    formTitle: {
        fontSize: "22px",
        color: "#333",
        marginBottom: "8px"
    },

    description: {
        color: "#888",
        fontSize: "14px",
        marginBottom: "25px"
    },

    formGroup: {
        marginBottom: "20px"
    },

    label: {
        display: "block",
        fontSize: "14px",
        fontWeight: "bold",
        color: "#444",
        marginBottom: "8px"
    },

    inputWrapper: {
        position: "relative",
        display: "flex",
        alignItems: "center"
    },

    inputIcon: {
        position: "absolute",
        left: "13px",
        color: "#999"
    },

    input: {
        width: "100%",
        height: "48px",
        padding: "0 42px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        fontSize: "14px",
        outline: "none",
        boxSizing: "border-box"
    },

    eyeButton: {
        position: "absolute",
        right: "12px",
        border: "none",
        background: "transparent",
        color: "#888",
        cursor: "pointer",
        display: "flex",
        alignItems: "center"
    },

    submitButton: {
        width: "100%",
        height: "48px",
        border: "none",
        borderRadius: "8px",
        background: "#667eea",
        color: "#fff",
        fontSize: "15px",
        fontWeight: "bold",
        cursor: "pointer",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "9px",
        marginTop: "10px"
    },

    error: {
        padding: "12px",
        background: "#fee2e2",
        color: "#dc2626",
        borderRadius: "8px",
        fontSize: "14px",
        marginBottom: "18px"
    },

    footer: {
        textAlign: "center",
        marginTop: "25px",
        fontSize: "14px",
        color: "#666"
    },

    link: {
        color: "#667eea",
        fontWeight: "bold",
        textDecoration: "none"
    }
};

export default Login;
