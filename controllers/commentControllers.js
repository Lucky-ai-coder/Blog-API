const Comment = require("../models/Comment");

exports.createComment = async (req, res) => {
  try {
    const { postId, author, text } = req.body;

    const comment = new Comment({ post: postId, author, text });
    await comment.save();

    res.status(201).json({ message: 'Comment successfully' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
