const express = require("express");
const router = express.Router();

const {
  getMyBlogs,
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
  toggleLike,
  increaseViews
} = require("../controllers/blogcontrollers");

const { protect } = require("../middleware/authmiddleware");

router.get("/", getAllBlogs);

router.get("/my-blogs", protect, getMyBlogs);

router.post("/", protect, createBlog);

router.patch("/:id/like", protect, toggleLike);

router.patch("/:id/view", increaseViews);

router.get("/:id", getBlogById);

router.put("/:id", protect, updateBlog);

router.delete("/:id", protect, deleteBlog);

module.exports = router;