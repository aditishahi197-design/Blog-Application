const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  content: { type: String, required: true },
  featuredImage: { type: String, default: "" },
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  category: { type: String, default: "General" },
  status: { type: String, enum: ["draft", "published"], default: "published" }
}, { timestamps: true });

module.exports = mongoose.model("Post", postSchema);
