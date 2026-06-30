import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/login-registration.css';

const MechanicLoginPage = () => {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleLogin = () => {
    alert("Mechanic login successful");
    navigate("/mechanic/dashboard");
  };

  return (
    <div className="container" data-page="login">
      <h2>Mechanic Login</h2>
      <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
      <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default MechanicLoginPage;