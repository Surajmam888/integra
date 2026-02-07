const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { addComment, deleteComment } = require("../controllers/commentController");

router.post("/:postId", auth, addComment);
router.delete("/:id", auth, deleteComment);

module.exports = router;
