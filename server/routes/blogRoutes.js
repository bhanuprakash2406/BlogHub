const express = require("express")
const {
    createBlog, 
    getAllBlogs, 
    getSingleBlog, 
    getMyBlogs,
    updateBlog,
    deleteBlog
} = require("../controllers/blogController.js")
const {authMiddleware} = require("../middleware/authMiddleware.js")
const {adminMiddleware} = require("../middleware/adminMiddleware.js")
const upload = require("../middleware/uploadMiddleware.js")

const router = express.Router();

router.get("/", getAllBlogs);

// Specific routes first
router.get("/my", authMiddleware, getMyBlogs);

// Dynamic routes last
router.get("/:id", getSingleBlog);
router.post("/", authMiddleware, upload.single("image"), createBlog);
router.put("/:id", authMiddleware, upload.single("image"), updateBlog);
router.delete("/:id", authMiddleware, deleteBlog);


module.exports = router
