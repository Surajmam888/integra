const Comment = require("../models/Comment");

exports.addComment = async (req, res) => {
  const comment = await Comment.create({
    text: req.body.text,
    post: req.params.postId,
    user: req.user.id
  });
  res.json(comment);
};

exports.deleteComment = async (req, res) => {
  const comment = await Comment.findById(req.params.id);
  if (comment.user.toString() !== req.user.id)
    return res.status(403).json({ message: "Not allowed" });

  await comment.deleteOne();
  res.json({ message: "Deleted" });
};
