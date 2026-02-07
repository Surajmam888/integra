const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const auth = require("../middleware/authMiddleware");

const {
  createPost,
  getPosts,
  getPostById
} = require("../controllers/postController");

router.get("/", getPosts);

router.get("/:id", getPostById);

router.post(
  "/",
  auth,
  upload.single("image"),
  createPost
);

module.exports = router;
