import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/user-module.css';

const LogoutPage1 = () => {
  const navigate = useNavigate();

  // Redirect to home after 2 seconds
  setTimeout(() => navigate("/"), 2000);

  return (
    <div className="user-module-container">
      {/* Left Sidebar */}
      <div className="user-sidebar">
        <button onClick={() => navigate("/driver/dashboard")}>Dashboard</button>
        <button onClick={() => navigate("/driver/details")}>Enter Driver Details</button>
        <button onClick={() => navigate("/driver/leave")}>Apply for Leave</button>
        <button onClick={() => navigate("/logout")}>Logout</button>
      </div>

      {/* Right Content Area */}
      <div className="user-content-area">
        <div className="container">
          <h2>You are logged out</h2>
          <p>Redirecting to home...</p>
        </div>
      </div>
    </div>
  );
};

export default LogoutPage1;