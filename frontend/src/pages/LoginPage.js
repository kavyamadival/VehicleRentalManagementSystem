import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login-registration.css";

const LoginPage = ({ title }) => {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ name: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleLogin = () => {
    if (!credentials.name || !credentials.password) {
      setError("Please fill all fields");
      return;
    }
    setError(""); // Clear error message if fields are filled
    alert(`${title} login successful`);
    
    if (title === "Receptionist") {
      navigate("/user/details");
    } else if (title === "Owner") {
      navigate("/owner/dashboard");
    } else if (title === "Admin") {
      navigate("/admin/dashboard");
    } else {
      navigate("/modules");
    }
  };

  return (
    <div className="container" data-page="login">
      <h2>{title} Login</h2>
      {error && <p className="error">{error}</p>}
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={credentials.name}
        onChange={handleChange}
        required
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={credentials.password}
        onChange={handleChange}
        required
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default LoginPage;
