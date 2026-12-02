const express = require("express");

const {
    getProfile, 
    allUsers, 
    deleteUser,
    getBlogStatistics
} = require("../controllers/adminController.js");

const {adminMiddleware} = require("../middleware/adminMiddleware.js")
const {authMiddleware} = require("../middleware/authMiddleware.js")

const router = express.Router();


router.get("/statistics", authMiddleware, adminMiddleware, getBlogStatistics);
router.get("/profile/:id", authMiddleware, adminMiddleware, getProfile);
router.get("/users", authMiddleware, adminMiddleware, allUsers);
router.delete("/users/:id",  authMiddleware, adminMiddleware, deleteUser);

module.exports = router