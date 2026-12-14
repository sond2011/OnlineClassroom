
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    GraduationCap,
    User,
    Mail,
    Lock,
    Eye,
    EyeOff,
    UserPlus
} from "lucide-react";

import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

function Register() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        const normalizedName = fullName.trim();
        const normalizedEmail = email.trim().toLowerCase();

        if (!normalizedName || !normalizedEmail || !password || !confirmPassword) {
            setError("Vui lòng nhập đầy đủ thông tin!");
            return;
        }

        if (normalizedName.length < 2) {
            setError("Họ tên phải có ít nhất 2 ký tự!");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(normalizedEmail)) {
            setError("Địa chỉ email không hợp lệ!");
            return;
        }

        if (password.length < 6) {
            setError("Mật khẩu phải có ít nhất 6 ký tự!");
            return;
        }

        if (password !== confirmPassword) {
            setError("Mật khẩu xác nhận không khớp!");
            return;
        }

        try {
            setLoading(true);

            const response = await api.post("/auth/register", {
                fullName: normalizedName,
                email: normalizedEmail,
                password
            });

            const { token, user } = response.data;

            setSuccess("Đăng ký thành công! Đang chuyển hướng...");

            login(token, user);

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
                        Tạo tài khoản để bắt đầu học tập
                    </p>
                </div>

                <h2 style={styles.formTitle}>Đăng ký tài khoản</h2>

                {error && (
                    <div style={styles.error}>
                        {error}
                    </div>
                )}

                {success && (
                    <div style={styles.success}>
                        {success}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div style={styles.formGroup}>
                        <label style={styles.label}>Họ và tên</label>

                        <div style={styles.inputWrapper}>
                            <User size={19} style={styles.inputIcon} />

                            <input
                                type="text"
                                placeholder="Nhập họ và tên"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                style={styles.input}
                                autoComplete="name"
                                disabled={loading}
                            />
                        </div>
                    </div>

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
                                placeholder="Ít nhất 6 ký tự"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                style={styles.input}
                                autoComplete="new-password"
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

                    <div style={styles.formGroup}>
                        <label style={styles.label}>Xác nhận mật khẩu</label>

                        <div style={styles.inputWrapper}>
                            <Lock size={19} style={styles.inputIcon} />

                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                placeholder="Nhập lại mật khẩu"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                style={styles.input}
                                autoComplete="new-password"
                                disabled={loading}
                            />

                            <button
                                type="button"
                                onClick={() =>
                                    setShowConfirmPassword(!showConfirmPassword)
                                }
                                style={styles.eyeButton}
                                disabled={loading}
                                aria-label="Hiện hoặc ẩn mật khẩu xác nhận"
                            >
                                {showConfirmPassword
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
                        <UserPlus size={19} />

                        {loading ? "Đang đăng ký..." : "Đăng ký ngay"}
                    </button>

                </form>

                <div style={styles.footer}>
                    Đã có tài khoản?
                    {" "}
                    <Link to="/login" style={styles.link}>
                        Đăng nhập ngay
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
        padding: "30px 15px",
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
        fontSize: "21px",
        color: "#333",
        marginBottom: "22px"
    },

    formGroup: {
        marginBottom: "18px"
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
        height: "46px",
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

    success: {
        padding: "12px",
        background: "#dcfce7",
        color: "#15803d",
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

export default Register;
