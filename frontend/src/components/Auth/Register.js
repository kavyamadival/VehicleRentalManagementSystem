import React, { useState } from "react";
import { useForm } from 'react-hook-form';
import { registerUser } from '../../services/auth';
import { useNavigate } from "react-router-dom";
// To:
import '../../styles/auth/AuthForms.css';export default function Register() {
  const { register, handleSubmit, formState: { errors }, watch } = useForm();
  const [error, setError] = useState("");
  const navigate = useNavigate();
// In Register.js
const onSubmit = async (data) => {
  try {
    console.log("Submitting:", data); // Debug log
    const response = await axios.post("/api/auth/register", data);
    console.log("Response:", response.data); // Debug log
    navigate("/login");
  } catch (err) {
    console.error("Registration error:", err.response?.data); // Detailed error
    setError(err.response?.data?.error || "Registration failed");
  }
};

  return (
    <div className="auth-form">
      <h2>Register</h2>
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          {...register("name", { required: "Name is required" })}
          placeholder="Full Name"
        />
        {errors.name && <p>{errors.name.message}</p>}

        <input
          {...register("email", { 
            required: "Email is required",
            pattern: { value: /@(driver|mechanic)\./, message: "Use @driver. or @mechanic. for role assignment" }
          })}
          placeholder="Email (e.g., user@driver.com)"
        />
        {errors.email && <p>{errors.email.message}</p>}

        <input
          {...register("password", { required: "Password is required", minLength: 6 })}
          type="password"
          placeholder="Password"
        />
        {errors.password && <p>Password must be 6+ characters</p>}

        <button type="submit">Register</button>
      </form>
      <p>Already have an account? <a href="/login">Login</a></p>
    </div>
  );
}