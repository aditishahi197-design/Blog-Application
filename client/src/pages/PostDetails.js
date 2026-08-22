import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../api";

const API_ORIGIN = "http://localhost:5000";

export default function PostDetails() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/posts/${id}`).then(r => setPost(r.data)).catch(() => navigate("/"));
  }, [id, navigate]);

  const remove = async () => {
    if (window.confirm("Delete this post? This cannot be undone.")) {
      try { await api.delete(`/posts/${id}`); navigate("/"); }
      catch (err) { alert(err.response?.data?.message || "Could not delete post"); }
    }
  };

  if (!post) return <div className="form-box"><h2>Loading story…</h2></div>;

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const canManage = user && (user.id === post.author?._id || user.role === "admin");

  return <main className="details">
    <Link className="back-link" to="/">← Back to stories</Link>
    {post.featuredImage && <img className="cover" src={`${API_ORIGIN}${post.featuredImage}`} alt={post.title} />}
    <div className="detail-copy">
      <div className="detail-status-row">
        <span className="pill">{post.category}</span>
        {post.status === "draft" && <span className="status-badge draft">DRAFT · PRIVATE</span>}
        {post.status === "published" && <span className="status-badge published">PUBLISHED</span>}
      </div>
      <h1>{post.title}</h1>
      <p className="meta">By <strong>{post.author?.name}</strong> · {new Date(post.createdAt).toLocaleDateString(undefined, {day:"numeric",month:"long",year:"numeric"})}</p>
      <div className="content" dangerouslySetInnerHTML={{ __html: post.content }} />
      {canManage && <div className="actions">
        <Link className="secondary-btn" to={`/create/${post._id}`}>Edit story</Link>
        <button className="danger-btn" onClick={remove}>Delete</button>
      </div>}
    </div>
  </main>;
}
