const Post = require("../models/Post");


exports.createPost = async (req, res) => {
  try {
    const { title, content, status, tags } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        message: "Title and content are required"
      });
    }

    const post = await Post.create({
      title,
      content,
      status,
      tags: tags ? tags.split(",") : [],
      image: req.file ? `/uploads/${req.file.filename}` : null,
      author: req.user.id
    });

    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


exports.getPosts = async (req, res) => {
  try {
    const { page = 1, search = "" } = req.query;
    const limit = 5;

    const query = {
      status: "published",
      $or: [
        { title: new RegExp(search, "i") },
        { content: new RegExp(search, "i") },
        { tags: new RegExp(search, "i") }
      ]
    };

    const posts = await Post.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (
      post.status !== "published" &&
      req.user?.role === "reader"
    ) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
