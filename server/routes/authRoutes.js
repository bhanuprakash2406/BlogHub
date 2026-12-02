const express = require("express");
const {
    register, 
    login, 
    logout,
    getUserProfile,
    updateProfile,
    deleteUserProfile,
} = require("../controllers/authController.js");

const {authMiddleware} = require("../middleware/authMiddleware.js")

const router = express.Router();

//public routes
router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);

//protected routes
router.get("/profile", authMiddleware, getUserProfile);
router.put("/profile/:id", authMiddleware, updateProfile);
router.delete("/profile", authMiddleware, deleteUserProfile);

module.exports = router
