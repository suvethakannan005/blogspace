const Comment = require("../models/comments");

const getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ blogId: req.params.id })
      .populate("user", "name")
      .sort({ createdAt: -1 });

    res.status(200).json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addComment = async (req, res) => {
  try {
    const { blogId, content } = req.body;

    if (!content || !content.trim()) {
      return res.status(400).json({ message: "Comment is required" });
    }

    const comment = await Comment.create({
      blogId,
      content,
      user: req.user._id
    });

    const result = await comment.populate("user", "name");

    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    if (comment.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await comment.deleteOne();

    res.status(200).json({ message: "Comment deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getComments, addComment, deleteComment };