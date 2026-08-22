import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submit = async e => {
    e.preventDefault();
    try {
      const { data } = await api.post("/auth/register", form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/");
    } catch (err) { setError(err.response?.data?.message || "Registration failed"); }
  };

  return <div className="form-box"><h1>Create Account</h1>{error && <p className="error">{error}</p>}
    <form onSubmit={submit}>
      <input placeholder="Full name" required onChange={e => setForm({...form,name:e.target.value})}/>
      <input placeholder="Email" type="email" required onChange={e => setForm({...form,email:e.target.value})}/>
      <input placeholder="Password" type="password" minLength="6" required onChange={e => setForm({...form,password:e.target.value})}/>
      <button>Register</button>
    </form>
    <p>Already registered? <Link to="/login">Login</Link></p>
  </div>;
}
