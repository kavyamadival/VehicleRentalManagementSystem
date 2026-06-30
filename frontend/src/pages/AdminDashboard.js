import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/user-module.css';

const AdminDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="user-module-container">
      {/* Left Sidebar */}
      <div className="user-sidebar">
     <button onClick={() => navigate("/tr")}>Trips</button> 
     <button onClick={() => navigate("/Dl")}>Driver List</button>
     <button onClick={() => navigate("/ml")}>Mechanic List</button>
        <button onClick={() => navigate("/owner/check-user-details")}>Check User Details</button>
        <button onClick={() => navigate("/")}>Back to Home</button>
      </div>

      {/* Right Content Area */}
      <div className="user-content-area">
        <div className="container">
          <h2>Welcome Back!!
            To Admin Dashboard</h2>
          <div className="button-container">
           
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;