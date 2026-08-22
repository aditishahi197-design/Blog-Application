import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submit = async e => {
    e.preventDefault();
    try {
      const { data } = await api.post("/auth/login", form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/");
    } catch (err) { setError(err.response?.data?.message || "Login failed"); }
  };

  return <div className="form-box"><h1>Login</h1>{error && <p className="error">{error}</p>}
    <form onSubmit={submit}>
      <input placeholder="Email" type="email" required onChange={e => setForm({...form,email:e.target.value})}/>
      <input placeholder="Password" type="password" required onChange={e => setForm({...form,password:e.target.value})}/>
      <button>Login</button>
    </form>
    <p>Don't have an account? <Link to="/register">Register</Link></p>
  </div>;
}
