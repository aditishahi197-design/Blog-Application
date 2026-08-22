import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ReactQuill from "react-quill";
import api from "../api";

const API_ORIGIN = "http://localhost:5000";

export default function CreatePost() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("General");
  const [status, setStatus] = useState("draft");
  const [image, setImage] = useState(null);
  const [existingImage, setExistingImage] = useState("");
  const [loading, setLoading] = useState(isEdit);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!isEdit) return;
    const loadPost = async () => {
      try {
        const { data } = await api.get(`/posts/${id}`);
        const user = JSON.parse(localStorage.getItem("user") || "null");
        if (!user || (user.id !== data.author?._id && user.role !== "admin")) {
          navigate(`/posts/${id}`);
          return;
        }
        setTitle(data.title || "");
        setContent(data.content || "");
        setCategory(data.category || "General");
        setStatus(data.status || "published");
        setExistingImage(data.featuredImage || "");
      } catch (err) {
        setError(err.response?.data?.message || "Could not load this post.");
      } finally { setLoading(false); }
    };
    loadPost();
  }, [id, isEdit, navigate]);

  const submit = async e => {
    e.preventDefault();
    setError("");
    if (!content.replace(/<(.|\n)*?>/g, "").trim()) {
      setError("Please add some content before saving.");
      return;
    }
    const form = new FormData();
    form.append("title", title);
    form.append("content", content);
    form.append("category", category);
    form.append("status", status);
    if (image) form.append("featuredImage", image);

    try {
      const { data } = isEdit
        ? await api.put(`/posts/${id}`, form)
        : await api.post("/posts", form);
      // Drafts stay private and return to your dashboard. Published stories
      // can be opened immediately after publishing.
      navigate(status === "draft" ? "/" : `/posts/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || `Could not ${isEdit ? "update" : "create"} post`);
    }
  };

  if (!localStorage.getItem("token"))
    return <div className="form-box"><h2>Please log in first.</h2><Link to="/login">Go to login →</Link></div>;

  if (loading) return <div className="editor-box loading">Opening your story…</div>;

  return <main className="editor-page">
    <div className="editor-header">
      <span className="eyebrow">{isEdit ? "Polish your story" : "A blank page"}</span>
      <h1>{isEdit ? "Edit your story" : "What do you want to say?"}</h1>
      <p>{isEdit ? "Your existing story is loaded below. Make your changes and save when you're ready." : "There is no perfect first sentence. Just begin."}</p>
    </div>
    <div className="editor-box">
      {error && <div className="error-banner">{error}</div>}
      <form onSubmit={submit}>
        <input className="title-input" placeholder="Give your story a title…" required value={title} onChange={e => setTitle(e.target.value)} />
        <div className="editor-row">
          <select className="genre-select" value={category} onChange={e => setCategory(e.target.value)} aria-label="Story genre">
            <option>General</option>
            <option>Technology</option>
            <option>Education</option>
            <option>Travel</option>
            <option>Lifestyle</option>
            <option>Business</option>
            <option>Health & Wellness</option>
            <option>Food & Cooking</option>
            <option>Books & Literature</option>
            <option>Entertainment</option>
            <option>Science</option>
            <option>Personal</option>
            <option>Photography</option>
            <option>Sports</option>
            <option>Finance</option>
            <option>Career</option>
          </select>
          <div className="status-switch" aria-label="Story status">
            <button type="button" className={status === "draft" ? "active" : ""} onClick={() => setStatus("draft")}>Draft</button>
            <button type="button" className={status === "published" ? "active" : ""} onClick={() => setStatus("published")}>Published</button>
          </div>
        </div>
        <div className={`status-note ${status}`}>
          {status === "draft"
            ? "Draft · Only you can see this story until you publish it."
            : "Published · This story will appear in the public feed."}
        </div>
        <ReactQuill theme="snow" value={content} onChange={setContent} placeholder="Start writing your story…" />
        {isEdit && existingImage && <div className="current-image">
          <span>Current cover image</span>
          <img src={`${API_ORIGIN}${existingImage}`} alt="Current cover" />
        </div>}
        <label className="file-label">
          <span>{isEdit ? "Replace cover image (optional)" : "Add a cover image (optional)"}</span>
          <input type="file" accept="image/*" onChange={e => setImage(e.target.files[0] || null)} />
        </label>
        <div className="editor-actions">
          <Link to={isEdit ? `/posts/${id}` : "/"}>Cancel</Link>
          <button className="primary-btn">
            {status === "draft" ? "Save draft ✦" : "Publish story ✦"}
          </button>
        </div>
      </form>
    </div>
  </main>;
}
