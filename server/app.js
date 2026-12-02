const express = require("express")
const cors = require("cors")
const cookieParser = require("cookie-parser")
require("dotenv").config();

const authRoutes = require("./routes/authRoutes.js")
const blogRouter = require("./routes/blogRoutes.js")
const adminRouter = require("./routes/adminRoutes.js")

const app = express();

app.use(cors({
    origin: "https://app.bloghub.qd.je",
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Static folder for images
app.use("/uploads", express.static("uploads/blogs"));

app.use("/api/auth", authRoutes);
app.use("/api/blogs", blogRouter);
app.use("/api/admin", adminRouter);

module.exports = app
