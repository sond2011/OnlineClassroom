
const User = require("../models/User");

// ==============================
// LẤY THÔNG TIN CÁ NHÂN
// ==============================
const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy tài khoản."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Lấy thông tin cá nhân thành công!",
            user
        });

    } catch (error) {
        console.error("Get profile error:", error);

        return res.status(500).json({
            success: false,
            message: "Lỗi máy chủ khi lấy thông tin cá nhân."
        });
    }
};

// ==============================
// CẬP NHẬT THÔNG TIN CÁ NHÂN
// ==============================
const updateProfile = async (req, res) => {
    try {
        const { fullName, email } = req.body;

        if (!fullName || !email) {
            return res.status(400).json({
                success: false,
                message: "Vui lòng nhập đầy đủ họ tên và email."
            });
        }

        const normalizedName = fullName.trim();
        const normalizedEmail = email.trim().toLowerCase();

        if (normalizedName.length < 2) {
            return res.status(400).json({
                success: false,
                message: "Họ tên phải có ít nhất 2 ký tự."
            });
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(normalizedEmail)) {
            return res.status(400).json({
                success: false,
                message: "Địa chỉ email không hợp lệ."
            });
        }

        // Kiểm tra email có thuộc tài khoản khác không
        const existingUser = await User.findOne({
            email: normalizedEmail,
            _id: { $ne: req.user._id }
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email này đã được sử dụng bởi tài khoản khác."
            });
        }

        const user = await User.findByIdAndUpdate(
            req.user._id,
            {
                fullName: normalizedName,
                email: normalizedEmail
            },
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy tài khoản."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Cập nhật thông tin thành công!",
            user
        });

    } catch (error) {
        console.error("Update profile error:", error);

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email này đã được sử dụng."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Lỗi máy chủ khi cập nhật thông tin."
        });
    }
};

// ==============================
// ĐỔI MẬT KHẨU
// ==============================
const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                success: false,
                message: "Vui lòng nhập đầy đủ mật khẩu."
            });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Mật khẩu mới phải có ít nhất 6 ký tự."
            });
        }

        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy tài khoản."
            });
        }

        const isPasswordValid = await user.comparePassword(currentPassword);

        if (!isPasswordValid) {
            return res.status(400).json({
                success: false,
                message: "Mật khẩu hiện tại không chính xác."
            });
        }

        user.password = newPassword;
        await user.save();

        return res.status(200).json({
            success: true,
            message: "Đổi mật khẩu thành công!"
        });

    } catch (error) {
        console.error("Change password error:", error);

        return res.status(500).json({
            success: false,
            message: "Lỗi máy chủ khi đổi mật khẩu."
        });
    }
};

module.exports = {
    getProfile,
    updateProfile,
    changePassword
};