const express = require("express");
const router = express.Router();

const {
  getComments,
  addComment,
  deleteComment
} = require("../controllers/commentcontrollers");

const { protect } = require("../middleware/authmiddleware");

router.get("/:id", getComments);
router.post("/", protect, addComment);
router.delete("/:id", protect, deleteComment);

module.exports = router;