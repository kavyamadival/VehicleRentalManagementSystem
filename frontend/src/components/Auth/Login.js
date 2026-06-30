import React, { useState } from "react";
import { useForm } from 'react-hook-form';
import { login } from '../../services/auth';
import { useNavigate } from "react-router-dom";
import axios from "axios";
// To:
import '../../styles/auth/AuthForms.css';export default function Login() {
  const { register, handleSubmit } = useForm();
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // In Login.js
const onSubmit = async (data) => {
  try {
    console.log("Login data:", data); // Debug log
    const response = await axios.post("/api/auth/login", data);
    console.log("Login response:", response.data); // Debug log
    localStorage.setItem("token", response.data.token);
    navigate("/dashboard");
  } catch (err) {
    console.error("Login error:", err.response?.data); // Detailed error
    setError(err.response?.data?.error || "Invalid credentials");
  }
};

  return (
    <div className="auth-form">
      <h2>Login</h2>
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          {...register("email", { required: true })}
          placeholder="Email"
        />
        <input
          {...register("password", { required: true })}
          type="password"
          placeholder="Password"
        />
        <button type="submit">Login</button>
      </form>
      <p>Need an account? <a href="/register">Register</a></p>
      <small>Admins/Owners: Use predefined credentials</small>
    </div>
  );
}