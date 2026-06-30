import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/user-module.css';

const DriverDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="user-module-container">
      {/* Left Sidebar */}
      <div className="user-sidebar">
        <button onClick={() => navigate("/driver/details")}>Enter Driver Details</button>
        <button onClick={() => navigate("/driver/leave")}>Apply for Leave</button>
        <button onClick={() => navigate("/logout")}>Logout</button>
      </div>

      {/* Right Content Area */}
      <div className="user-content-area">
        <div className="container">
          <div className="button-container">
            <h1>Welcome to Driver Dashboard</h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriverDashboard;