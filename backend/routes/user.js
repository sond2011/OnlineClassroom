
const express = require("express");
const router = express.Router();

const {
    getProfile,
    updateProfile,
    changePassword
} = require("../controllers/userController");

const { protect } = require("../middleware/authMiddleware");

// Lấy thông tin cá nhân
router.get("/profile", protect, getProfile);

// Cập nhật thông tin cá nhân
router.put("/profile", protect, updateProfile);

// Đổi mật khẩu
router.put("/change-password", protect, changePassword);

module.exports = router;
