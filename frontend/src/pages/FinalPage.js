import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/user-module.css';

const FinalPage = () => {
  const navigate = useNavigate();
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
        <h2>What would you like to do next?</h2>
        <button onClick={() => navigate("/")}>Go to Home</button>
        <button onClick={() => navigate("/logout")}>Logout</button>
      </div>
    </div>
  );
};

export default FinalPage;