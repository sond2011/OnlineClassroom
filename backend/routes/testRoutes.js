
const express = require("express");
const router = express.Router();

const {
    protect,
    authorize
} = require("../middleware/authMiddleware");

// API chỉ dành cho Admin
router.get(
    "/admin",
    protect,
    authorize("admin"),
    (req, res) => {
        res.status(200).json({
            success: true,
            message: "Admin truy cập thành công!",
            user: req.user.fullName,
            role: req.user.role
        });
    }
);

// API dành cho Admin và Teacher
router.get(
    "/teacher",
    protect,
    authorize("admin", "teacher"),
    (req, res) => {
        res.status(200).json({
            success: true,
            message: "Teacher truy cập thành công!",
            user: req.user.fullName,
            role: req.user.role
        });
    }
);

// API dành cho Student
router.get(
    "/student",
    protect,
    authorize("student"),
    (req, res) => {
        res.status(200).json({
            success: true,
            message: "Student truy cập thành công!",
            user: req.user.fullName,
            role: req.user.role
        });
    }
);

module.exports = router;
