const Blog = require("../models/Blog.js")
const User = require("../models/User.js")
const mongoose = require("mongoose")

// Create Blog
const createBlog = async (req, res) => {
    try {
        const { title, content, category, excerpt } = req.body;

        // Check required fields
        if (!title || !content || !category) {
            return res.status(400).json({
                message: "Title, content and category are required"
            });
        }

        // Create blog
        const blog = await Blog.create({
            title,
            content,
            category,
            excerpt,
            image: req.file ? req.file.filename : "",
            author: req.user._id
        });

        res.status(201).json({
            message: "Blog created successfully",
            blog
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Get All Blogs
const getAllBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find()
            .populate("author", "name email")
            .sort({ createdAt: -1 });
        
        res.status(200).json({
            message: "Blogs fetched successfully",
            totalBlogs: blogs.length,
            blogs
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get Single Blog
const getSingleBlog = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate blog ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid blog ID"
            });
        }

        // Find blog
        const blog = await Blog.findById(id)
            .populate("author", "name email");

        if (!blog) {
            return res.status(404).json({
                message: "Blog not found"
            });
        }

        res.status(200).json({
            message: "Blog fetched successfully",
            blog
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

//get user blogs
const getMyBlogs = async (req, res) => {
    try {
        const userId = req.user._id;

        const blogs = await Blog.find({
            author: userId
        })
            .populate("author", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "My blogs fetched successfully",
            totalBlogs: blogs.length,
            blogs
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Update Blog
const updateBlog = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content, category, excerpt } = req.body;

        // Validate blog ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid blog ID"
            });
        }

        // Find blog
        const blog = await Blog.findById(id);

        if (!blog) {
            return res.status(404).json({
                message: "Blog not found"
            });
        }

        // Check ownership or admin role
        if (
            blog.author.toString() !== req.user._id.toString() &&
            req.user.role !== "admin"
        ) {
            return res.status(403).json({
                message: "You are not allowed to update this blog"
            });
        }

        // Update fields
        blog.title = title ?? blog.title;
        blog.content = content ?? blog.content;
        blog.category = category ?? blog.category;
        blog.excerpt = excerpt ?? blog.excerpt;

        if (req.file) {
            blog.image = req.file.filename;
        }

        await blog.save();

        res.status(200).json({
            message: "Blog updated successfully",
            blog
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const deleteBlog = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate blog ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid blog ID"
            });
        }

        // Find blog
        const blog = await Blog.findById(id);

        if (!blog) {
            return res.status(404).json({
                message: "Blog not found"
            });
        }

        // Check ownership or admin role
        if (
            blog.author.toString() !== req.user._id.toString() &&
            req.user.role !== "admin"
        ) {
            return res.status(403).json({
                message: "You are not allowed to delete this blog"
            });
        }

        // Delete blog
        await Blog.findByIdAndDelete(id);

        res.status(200).json({
            message: "Blog deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createBlog,
    getAllBlogs,
    getSingleBlog,
    getMyBlogs,
    updateBlog,
    deleteBlog,
}
