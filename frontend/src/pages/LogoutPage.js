import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/user-module.css';

const LogoutPage = () => {
  const navigate = useNavigate();
  setTimeout(() => navigate("/"), 2000);
  return (
    <div className="user-module-container">
      {/* Left Sidebar */}
      <div className="user-sidebar">
        <button onClick={() => navigate("/user/details")}>User Details</button>
        <button onClick={() => navigate("/select-vehicle")}>Select Vehicle</button>
        <button onClick={() => navigate("/payment")}>Payment</button>
        <button onClick={() => navigate("/final-page")}>Final Page</button>
      </div>

      {/* Right Content Area */}
      <div className="user-content-area">
        <h2>You are logged out</h2>
        <p>Redirecting to home...</p>
      </div>
    </div>
  );
};

export default LogoutPage;