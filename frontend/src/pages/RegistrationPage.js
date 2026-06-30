import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/login-registration.css';

const RegistrationPage = ({ title }) => {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/register", formData);
      alert(response.data.message);
      if (title === "User") {
        navigate("/user/login");
      } else if (title === "Driver") {
        navigate("/driver/login");
      } else if (title === "Mechanic") {
        navigate("/mechanic/login");
      } else if (title === "Owner") {
        navigate("/owner/login");
      } else {
        navigate("/modules");
      }
    } catch (error) {
      alert("Registration failed");
    }
  };

  return (
    <div className="container" data-page="registration">
      <h2>{title} Registration</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Name" onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default RegistrationPage;