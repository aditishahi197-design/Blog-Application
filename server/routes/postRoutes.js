const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const jwt = require("jsonwebtoken");

// Allows public visitors to read published posts while still identifying a
// logged-in owner/admin when a draft is requested.
const optionalAuth = (req, _res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (token) {
    try { req.user = jwt.verify(token, process.env.JWT_SECRET); } catch (_) {}
  }
  next();
};
const upload = require("../middleware/uploadMiddleware");
const { getPosts, getMyPosts, getPost, createPost, updatePost, deletePost } = require("../controllers/postController");

router.get("/", getPosts);
router.get("/mine", auth, getMyPosts);
router.get("/:id", optionalAuth, getPost);
router.post("/", auth, upload.single("featuredImage"), createPost);
router.put("/:id", auth, upload.single("featuredImage"), updatePost);
router.delete("/:id", auth, deletePost);

module.exports = router;
