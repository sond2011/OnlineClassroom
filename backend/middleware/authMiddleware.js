
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Xác thực token
const protect = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        // Kiểm tra token có được gửi lên không
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Bạn chưa đăng nhập hoặc chưa cung cấp token."
            });
        }

        const token = authHeader.split(" ")[1];

        // Xác minh token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Tìm người dùng trong MongoDB
        const user = await User.findById(decoded.id).select("-password");

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Tài khoản không tồn tại."
            });
        }

        if (user.status !== "active") {
            return res.status(403).json({
                success: false,
                message: "Tài khoản của bạn đã bị vô hiệu hóa."
            });
        }

        // Gắn thông tin người dùng vào request
        req.user = user;

        next();

    } catch (error) {
        console.error("Authentication error:", error.message);

        return res.status(401).json({
            success: false,
            message: "Token không hợp lệ hoặc đã hết hạn."
        });
    }
};

// Kiểm tra quyền truy cập
const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: "Bạn không có quyền truy cập chức năng này."
            });
        }

        next();
    };
};

module.exports = { protect, authorize };
