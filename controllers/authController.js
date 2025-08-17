const Post = require('../models/Post');
const Comment = require("../models/Comment");

exports.register = async (req, res) => {
  const { title, content, author } = req.body;

  try {
    

    const post = new Post({ title, content, author });
    await post.save();

    res.status(201).json({ message: 'Post registered successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};



exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.find();
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getPostWithComments = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: "Post not found" });

    const comments = await Comment.find({ post: post._id });
    res.json({ post, comments });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};




exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    res.json({ message: 'Post deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};