const User = require("../models/User.js");
const Blog = require("../models/Blog.js");
const mongoose = require("mongoose")

const getProfile = async (req, res) => {
    try {
        const { id } = req.params
        
        // Validate blog ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid User ID"
            });
        }

        // Find User
        const user = await User.findById(id).select("-password");
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User details fetched successfully",
            user: user
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}

const allUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password").sort({ createdAt: -1 });

        if (!users) {
            return res.status(404).json({
                message: "User's not found"
            });
        }

        res.status(200).json({
            message: "All User's fetch successful",
            totalUsers: users.length,
            users: users
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate blog ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid User ID"
            });
        }

        const user = await User.findById(id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Delete all blogs created by this user
        await Blog.deleteMany({ author: id });

        // Delete user account
        await User.findByIdAndDelete(id);

        res.status(200).json({
            message: "User deleted successful",
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}
const getBlogStatistics = async (req, res) => {
    try {
        const totalBlogs = await Blog.countDocuments();
        const totalUsers = await User.countDocuments();

        const recentBlogs = await Blog.find()
            .populate("author", "name")
            .sort({ createdAt: -1 })
            .limit(5);

        res.status(200).json({
            message: "Statistics fetched successfully",
            totalBlogs,
            totalUsers,
            recentBlogs
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { getProfile, allUsers, deleteUser, getBlogStatistics}

