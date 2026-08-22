const Post = require("../models/Post");

exports.getPosts = async (req, res) => {
  try {
    const { search, category, mine } = req.query;
    const query = {};
    if (search) query.$or = [
      { title: { $regex: search, $options: "i" } },
      { content: { $regex: search, $options: "i" } }
    ];
    if (category) query.category = category;

    // The public feed must never expose drafts.
    query.status = "published";

    const posts = await Post.find(query)
      .populate("author", "name email")
      .sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

exports.getMyPosts = async (req, res) => {
  try {
    const posts = await Post.find({ author: req.user.id })
      .populate("author", "name email")
      .sort({ updatedAt: -1 });
    res.json(posts);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

exports.getPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate("author", "name email");
    if (!post) return res.status(404).json({ message: "Post not found" });

    // Drafts are private. Only the owner (or an admin) can open a draft.
    if (post.status === "draft") {
      const tokenUser = req.user;
      const isOwner = tokenUser && post.author._id.toString() === tokenUser.id;
      const isAdmin = tokenUser && tokenUser.role === "admin";
      if (!isOwner && !isAdmin) {
        return res.status(404).json({ message: "Post not found" });
      }
    }

    res.json(post);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

exports.createPost = async (req, res) => {
  try {
    const { title, content, category, status } = req.body;
    const post = await Post.create({
      title, content, category, status,
      author: req.user.id,
      featuredImage: req.file ? `/uploads/${req.file.filename}` : ""
    });
    res.status(201).json(await post.populate("author", "name email"));
  } catch (error) { res.status(400).json({ message: error.message }); }
};

exports.updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    if (post.author.toString() !== req.user.id && req.user.role !== "admin")
      return res.status(403).json({ message: "You can edit only your own posts" });

    // Only replace fields that were actually sent. This preserves existing
    // values (especially the cover image) during a partial update.
    if (req.body.title !== undefined) post.title = req.body.title;
    if (req.body.content !== undefined) post.content = req.body.content;
    if (req.body.category !== undefined) post.category = req.body.category;
    if (req.body.status !== undefined) post.status = req.body.status;
    if (req.file) post.featuredImage = `/uploads/${req.file.filename}`;

    await post.save();
    res.json(await post.populate("author", "name email"));
  } catch (error) { res.status(400).json({ message: error.message }); }
};

exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    if (post.author.toString() !== req.user.id && req.user.role !== "admin")
      return res.status(403).json({ message: "You can delete only your own posts" });
    await post.deleteOne();
    res.json({ message: "Post deleted successfully" });
  } catch (error) { res.status(500).json({ message: error.message }); }
};
