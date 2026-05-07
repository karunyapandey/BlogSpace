const express = require("express");
const router = express.Router();

const Post = require("../models/Post");
const Comment = require("../models/Comment");
const verifyToken = require("../middleware/authMiddleware");

// ======================
// ✅ CREATE POST
// ======================
router.post("/", verifyToken, async (req, res) => {
  try {
    console.log("BODY:", req.body);     // 🔍 debug
    console.log("USER:", req.user);     // 🔍 debug

    const { title, content, tags } = req.body;

    // ❌ validation
    if (!title || !content) {
      return res.status(400).json({ message: "Title and content required" });
    }

    // ✅ create post
    const newPost = new Post({
      title,
      content,
      userId: req.user.id,
      tags: tags || [],
      likes: [], // Ensure likes is initialized as empty array
    });

    const savedPost = await newPost.save();

    res.status(201).json(savedPost);

  } catch (err) {
    console.error("POST ERROR:", err); // 🔍 debug
    res.status(500).json({ error: err.message });
  }
});


// ======================
// ✅ GET ALL POSTS
// ======================
router.get("/", async (req, res) => {
  try {
    const posts = await Post.find();
    res.status(200).json(posts);
  } catch (err) {
    console.error("GET ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});


// ======================
// ✅ GET SINGLE POST
// ======================
router.get("/:id", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ======================
// ✅ DELETE POST
// ======================
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    // 🔐 allow only owner
    if (post.userId !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await post.deleteOne();

    res.json({ message: "Post deleted successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ======================
// ✅ UPDATE POST
// ======================
router.put("/:id", verifyToken, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    // 🔐 allow only owner
    if (post.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const { title, content } = req.body;

    // ❌ validation
    if (!title || !content) {
      return res.status(400).json({ message: "Title and content required" });
    }

    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,
      { title, content },
      { new: true }
    );

    res.json(updatedPost);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ======================
// ✅ LIKE/UNLIKE POST
// ======================
router.post("/:id/like", verifyToken, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const userId = req.user.id;
    const isLiked = post.likes.includes(userId);

    if (isLiked) {
      // Unlike
      post.likes = post.likes.filter(id => id.toString() !== userId);
    } else {
      // Like
      post.likes.push(userId);
    }

    await post.save();
    res.json({ likes: post.likes.length, isLiked: !isLiked });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ======================
// ✅ GET POSTS BY USER
// ======================
router.get("/user/:userId", async (req, res) => {
  try {
    const posts = await Post.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    res.status(200).json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ======================
// ✅ SEARCH POSTS
// ======================
router.get("/search/:query", async (req, res) => {
  try {
    const query = req.params.query;
    const posts = await Post.find({
      $or: [
        { title: { $regex: query, $options: 'i' } },
        { content: { $regex: query, $options: 'i' } },
        { tags: { $in: [new RegExp(query, 'i')] } }
      ]
    }).sort({ createdAt: -1 });
    res.status(200).json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ======================
// ✅ GET POSTS BY TAG
// ======================
router.get("/tag/:tag", async (req, res) => {
  try {
    const posts = await Post.find({ tags: req.params.tag }).sort({ createdAt: -1 });
    res.status(200).json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ======================
// ✅ INCREMENT VIEW COUNT
// ======================
router.post("/:id/view", async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    );

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.json({ views: post.views });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ======================
// ✅ GET FEATURED POSTS
// ======================
router.get("/featured/all", async (req, res) => {
  try {
    const posts = await Post.find({ featured: true }).sort({ createdAt: -1 });
    res.status(200).json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;