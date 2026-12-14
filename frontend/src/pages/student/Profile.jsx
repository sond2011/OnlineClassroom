
import { useEffect, useState } from "react";
import {
    User,
    Mail,
    Shield,
    CircleCheck,
    Save,
    ArrowLeft,
    GraduationCap
} from "lucide-react";
import { Link } from "react-router-dom";

import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

function Profile() {
    const { user, token, login } = useAuth();

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Lấy thông tin mới nhất từ Backend
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get("/users/profile");

                setFullName(response.data.user.fullName);
                setEmail(response.data.user.email);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Không thể tải thông tin cá nhân."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    // Cập nhật thông tin cá nhân
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        const normalizedName = fullName.trim();
        const normalizedEmail = email.trim().toLowerCase();

        if (!normalizedName || !normalizedEmail) {
            setError("Vui lòng nhập đầy đủ họ tên và email.");
            return;
        }

        if (normalizedName.length < 2) {
            setError("Họ tên phải có ít nhất 2 ký tự.");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(normalizedEmail)) {
            setError("Địa chỉ email không hợp lệ.");
            return;
        }

        try {
            setSaving(true);

            const response = await api.put("/users/profile", {
                fullName: normalizedName,
                email: normalizedEmail
            });

            const updatedUser = response.data.user;

            // Cập nhật thông tin trong AuthContext
            login(token, updatedUser);

            setFullName(updatedUser.fullName);
            setEmail(updatedUser.email);

            setSuccess("Cập nhật thông tin thành công!");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Không thể cập nhật thông tin."
            );
        } finally {
            setSaving(false);
        }
    };

    const roleLabels = {
        admin: "Quản trị viên",
        teacher: "Giảng viên",
        student: "Sinh viên"
    };

    if (loading) {
        return (
            <div style={styles.center}>
                Đang tải thông tin cá nhân...
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <div style={styles.card}>

                <div style={styles.header}>
                    <div style={styles.logo}>
                        <GraduationCap size={30} color="#fff" />
                    </div>

                    <h1 style={styles.title}>
                        Thông tin cá nhân
                    </h1>

                    <p style={styles.subtitle}>
                        Quản lý thông tin tài khoản của bạn
                    </p>
                </div>

                <div style={styles.avatar}>
                    <User size={42} color="#667eea" />
                </div>

                <div style={styles.userName}>
                    {user?.fullName || fullName}
                </div>

                <div style={styles.role}>
                    {roleLabels[user?.role] || user?.role}
                </div>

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
                        <label style={styles.label}>
                            <User size={16} />
                            Họ và tên
                        </label>

                        <input
                            type="text"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            style={styles.input}
                            disabled={saving}
                        />
                    </div>

                    <div style={styles.formGroup}>
                        <label style={styles.label}>
                            <Mail size={16} />
                            Email
                        </label>

                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            style={styles.input}
                            disabled={saving}
                        />
                    </div>

                    <div style={styles.infoBox}>
                        <div style={styles.infoRow}>
                            <Shield size={18} color="#667eea" />

                            <span>Vai trò:</span>

                            <strong>
                                {roleLabels[user?.role] || user?.role}
                            </strong>
                        </div>

                        <div style={styles.infoRow}>
                            <CircleCheck size={18} color="#16a34a" />

                            <span>Trạng thái:</span>

                            <strong style={{ color: "#16a34a" }}>
                                {user?.status === "active"
                                    ? "Đang hoạt động"
                                    : "Không hoạt động"}
                            </strong>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={saving}
                        style={{
                            ...styles.saveButton,
                            opacity: saving ? 0.7 : 1
                        }}
                    >
                        <Save size={18} />

                        {saving
                            ? "Đang lưu..."
                            : "Lưu thay đổi"}
                    </button>

                </form>

                <Link to="/" style={styles.backLink}>
                    <ArrowLeft size={17} />
                    Quay lại trang chủ
                </Link>

            </div>
        </div>
    );
}

const styles = {
    container: {
        minHeight: "100vh",
        background: "#f3f4f6",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "25px 15px",
        boxSizing: "border-box",
        fontFamily: "Arial, sans-serif"
    },

    center: {
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
        color: "#555"
    },

    card: {
        width: "100%",
        maxWidth: "480px",
        background: "#fff",
        padding: "30px",
        borderRadius: "16px",
        boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
        boxSizing: "border-box"
    },

    header: {
        textAlign: "center",
        marginBottom: "25px"
    },

    logo: {
        width: "60px",
        height: "60px",
        borderRadius: "15px",
        background: "#667eea",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        margin: "0 auto 15px"
    },

    title: {
        fontSize: "24px",
        color: "#333",
        margin: "0 0 8px"
    },

    subtitle: {
        color: "#888",
        fontSize: "14px",
        margin: 0
    },

    avatar: {
        width: "85px",
        height: "85px",
        borderRadius: "50%",
        background: "#eef0ff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        margin: "0 auto 12px"
    },

    userName: {
        textAlign: "center",
        fontSize: "20px",
        fontWeight: "bold",
        color: "#333"
    },

    role: {
        textAlign: "center",
        fontSize: "13px",
        color: "#667eea",
        marginTop: "6px",
        marginBottom: "25px"
    },

    formGroup: {
        marginBottom: "18px"
    },

    label: {
        display: "flex",
        alignItems: "center",
        gap: "8px",
        fontSize: "14px",
        fontWeight: "bold",
        color: "#444",
        marginBottom: "8px"
    },

    input: {
        width: "100%",
        height: "46px",
        padding: "0 13px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        fontSize: "14px",
        boxSizing: "border-box",
        outline: "none"
    },

    infoBox: {
        background: "#f8f9ff",
        padding: "15px",
        borderRadius: "9px",
        marginTop: "20px",
        marginBottom: "20px"
    },

    infoRow: {
        display: "flex",
        alignItems: "center",
        gap: "9px",
        fontSize: "14px",
        color: "#555",
        margin: "8px 0"
    },

    saveButton: {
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
        alignItems: "center",
        justifyContent: "center",
        gap: "9px"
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

    backLink: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "7px",
        marginTop: "22px",
        color: "#667eea",
        textDecoration: "none",
        fontSize: "14px"
    }
};

export default Profile;
