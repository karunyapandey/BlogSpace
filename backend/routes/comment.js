const express = require("express");
const router = express.Router();

const Comment = require("../models/Comment");
const verifyToken = require("../middleware/authMiddleware");

// ======================
// ✅ CREATE COMMENT
// ======================
router.post("/", verifyToken, async (req, res) => {
  try {
    const { content, postId } = req.body;

    if (!content || !postId) {
      return res.status(400).json({ message: "Content and postId required" });
    }

    // Get username from user (assuming we have it in req.user, but we need to fetch it)
    const User = require("../models/User");
    const user = await User.findById(req.user.id);

    const newComment = new Comment({
      content,
      postId,
      userId: req.user.id,
      username: user.username,
    });

    const savedComment = await newComment.save();
    res.status(201).json(savedComment);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ======================
// ✅ GET COMMENTS FOR POST
// ======================
router.get("/:postId", async (req, res) => {
  try {
    const comments = await Comment.find({ postId: req.params.postId }).sort({ createdAt: -1 });
    res.status(200).json(comments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ======================
// ✅ DELETE COMMENT
// ======================
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    // Allow only comment owner to delete
    if (comment.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await comment.deleteOne();
    res.json({ message: "Comment deleted successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;