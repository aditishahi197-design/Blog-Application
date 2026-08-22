import React, { useEffect, useState } from "react";
import { BrowserRouter, Link, Routes, Route, useNavigate } from "react-router-dom";
import api from "./api";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreatePost from "./pages/CreatePost";
import PostDetails from "./pages/PostDetails";

const API_ORIGIN = "http://localhost:5050";

function getUser() {
  try { return JSON.parse(localStorage.getItem("user") || "null"); }
  catch { return null; }
}

function Home() {
  const [posts, setPosts] = useState([]);
  const [myPosts, setMyPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const user = getUser();

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/posts${search ? `?search=${encodeURIComponent(search)}` : ""}`);
      setPosts(data);

      if (user && localStorage.getItem("token")) {
        try {
          const mine = await api.get("/posts/mine");
          setMyPosts(mine.data);
        } catch {
          setMyPosts([]);
        }
      } else {
        setMyPosts([]);
      }
    } finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const remove = async id => {
    if (!window.confirm("Delete this post? This cannot be undone.")) return;
    try {
      await api.delete(`/posts/${id}`);
      load();
    } catch (err) { alert(err.response?.data?.message || "Could not delete post"); }
  };

  return <main>
    {user && (
      <section className="dashboard">
        <div className="welcome-card">
          <div className="avatar">{user.name?.charAt(0).toUpperCase()}</div>
          <div className="welcome-copy">
            <span className="eyebrow">{user.role === "admin" ? "Admin dashboard" : "Your writing space"}</span>
            <h2>Welcome back, {user.name} <span>✦</span></h2>
            <p>{user.email}</p>
          </div>
          <Link className="primary-btn dashboard-create" to="/create">+ Write a story</Link>
        </div>

        <div className="stats">
          <div><strong>{myPosts.length}</strong><span>Your posts</span></div>
          <div><strong>{myPosts.filter(p => p.status === "published").length}</strong><span>Published</span></div>
          <div><strong>{myPosts.filter(p => p.status === "draft").length}</strong><span>Drafts</span></div>
        </div>

        <div className="section-heading">
          <div><span className="eyebrow">Your collection</span><h2>Your stories</h2></div>
          <Link to="/create">Create new →</Link>
        </div>

        {myPosts.length ? <div className="my-posts">
          {myPosts.map(post => <article className="mini-card" key={post._id}>
            {post.featuredImage
              ? <img src={`${API_ORIGIN}${post.featuredImage}`} alt={post.title} />
              : <div className="image-placeholder">✍</div>}
            <div className="mini-card-body">
              <div className="mini-card-meta">
                <span className="pill">{post.category}</span>
                <span className={`status-badge ${post.status}`}>{post.status === "draft" ? "DRAFT" : "PUBLISHED"}</span>
              </div>
              <h3>{post.title}</h3>
              <p>{new Date(post.createdAt).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}</p>
              <div className="card-actions">
                <Link to={`/create/${post._id}`}>Edit</Link>
                <Link to={`/posts/${post._id}`}>Read</Link>
                <button className="danger-link" onClick={() => remove(post._id)}>Delete</button>
              </div>
            </div>
          </article>)}
        </div> : <div className="empty-state">
          <div className="empty-icon">✎</div>
          <h3>Your first story is waiting</h3>
          <p>Turn an idea, experience, or little thought into something worth sharing.</p>
          <Link className="primary-btn" to="/create">Create your first post</Link>
        </div>}
      </section>
    )}

    <section className="hero">
      <div className="hero-inner">
        <span className="eyebrow">A little corner for your ideas</span>
        <h1>Write something<br /><em>worth remembering.</em></h1>
        <p>Share your thoughts, stories and discoveries with a community that loves to read.</p>
        {!user && <Link className="primary-btn hero-btn" to="/register">Start writing ✦</Link>}
        <div className="search">
          <input placeholder="Search stories..." value={search} onChange={e => setSearch(e.target.value)} onKeyDown={e => e.key === "Enter" && load()} />
          <button onClick={load}>Search</button>
        </div>
      </div>
    </section>

    <section className="discover">
      <div className="section-heading">
        <div><span className="eyebrow">From the community</span><h2>Fresh stories</h2></div>
      </div>
      {loading ? <div className="loading">Finding something lovely to read…</div> :
      <div className="grid">
        {posts.map(post => <article className="card" key={post._id}>
          {post.featuredImage ? <img src={`${API_ORIGIN}${post.featuredImage}`} alt={post.title} /> : <div className="card-placeholder">✦</div>}
          <div className="card-body">
            <span className="pill">{post.category}</span>
            <h2>{post.title}</h2>
            <p className="author-line">By {post.author?.name || "Unknown"} · {new Date(post.createdAt).toLocaleDateString()}</p>
            <Link to={`/posts/${post._id}`}>Read story <span>→</span></Link>
          </div>
        </article>)}
        {!posts.length && <div className="empty-state">No stories found. Try another search.</div>}
      </div>}
    </section>
  </main>;
}

function Nav() {
  const navigate = useNavigate();
  const user = getUser();
  const logout = () => { localStorage.clear(); navigate("/"); window.location.reload(); };
  return <nav>
    <Link className="brand" to="/"><span>✦</span> BlogSpace</Link>
    <div className="nav-links">
      <Link to="/">Home</Link>
      {user ? <>
        <Link to="/create">Write</Link>
        <span className="nav-user">{user.name}</span>
        <button className="nav-logout" onClick={logout}>Log out</button>
      </> : <>
        <Link to="/login">Log in</Link>
        <Link className="nav-join" to="/register">Join BlogSpace</Link>
      </>}
    </div>
  </nav>;
}

export default function App() {
  return <BrowserRouter>
    <Nav />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/create" element={<CreatePost />} />
      <Route path="/create/:id" element={<CreatePost />} />
      <Route path="/posts/:id" element={<PostDetails />} />
    </Routes>
    <footer><span>✦ BlogSpace</span><small>Made for people who have something to say.</small></footer>
  </BrowserRouter>;
}
