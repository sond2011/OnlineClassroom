
const User = require("../models/User");
const jwt = require("jsonwebtoken");

// Tạo JWT Token
const generateToken = (user) => {
    return jwt.sign(
        {
            id: user._id,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "7d"
        }
    );
};

// ==============================
// ĐĂNG KÝ TÀI KHOẢN
// ==============================
const register = async (req, res) => {
    try {
        const { fullName, email, password } = req.body;

        // Kiểm tra dữ liệu đầu vào
        if (!fullName || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Vui lòng nhập đầy đủ họ tên, email và mật khẩu."
            });
        }

        // Chuẩn hóa dữ liệu
        const normalizedName = fullName.trim();
        const normalizedEmail = email.trim().toLowerCase();

        // Kiểm tra họ tên
        if (normalizedName.length < 2) {
            return res.status(400).json({
                success: false,
                message: "Họ tên phải có ít nhất 2 ký tự."
            });
        }

        // Kiểm tra định dạng email cơ bản
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(normalizedEmail)) {
            return res.status(400).json({
                success: false,
                message: "Địa chỉ email không hợp lệ."
            });
        }

        // Kiểm tra mật khẩu
        if (typeof password !== "string" || password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Mật khẩu phải có ít nhất 6 ký tự."
            });
        }

        // Kiểm tra email đã tồn tại
        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email này đã được đăng ký."
            });
        }

        // Tạo tài khoản mới
        // Role mặc định là student theo User model
        const user = await User.create({
            fullName: normalizedName,
            email: normalizedEmail,
            password
        });

        const token = generateToken(user);

        return res.status(201).json({
            success: true,
            message: "Đăng ký tài khoản thành công!",
            token,
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                role: user.role,
                status: user.status
            }
        });

    } catch (error) {
        console.error("Register error:", error);

        // Trường hợp hai request đăng ký cùng một email
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email này đã được đăng ký."
            });
        }

        // Lỗi validation từ Mongoose
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        return res.status(500).json({
            success: false,
            message: "Lỗi máy chủ khi đăng ký tài khoản."
        });
    }
};

// ==============================
// ĐĂNG NHẬP TÀI KHOẢN
// ==============================
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Vui lòng nhập email và mật khẩu."
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Email hoặc mật khẩu không chính xác."
            });
        }

        if (user.status !== "active") {
            return res.status(403).json({
                success: false,
                message: "Tài khoản của bạn hiện không hoạt động."
            });
        }

        const isPasswordValid = await user.comparePassword(password);

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Email hoặc mật khẩu không chính xác."
            });
        }

        const token = generateToken(user);

        return res.status(200).json({
            success: true,
            message: "Đăng nhập thành công!",
            token,
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                role: user.role,
                status: user.status
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            success: false,
            message: "Lỗi máy chủ khi đăng nhập."
        });
    }
};

module.exports = {
    register,
    login
};
