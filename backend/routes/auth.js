
const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

router.post("/register", authController.register);
router.post("/login", authController.login);

// API kiểm tra người dùng hiện tại
router.get("/me", protect, (req, res) => {
    res.status(200).json({
        success: true,
        message: "Xác thực người dùng thành công!",
        user: {
            id: req.user._id,
            fullName: req.user.fullName,
            email: req.user.email,
            role: req.user.role,
            status: req.user.status
        }
    });
});

module.exports = router;
