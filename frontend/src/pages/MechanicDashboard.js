import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/user-module.css';

const MechanicDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="user-module-container">
      {/* Left Sidebar */}
      <div className="user-sidebar">
        <button onClick={() => navigate("/mechanic/details")}>Enter Mechanic details</button>
        <button onClick={() => navigate("/mechanic/vehicle-test-report")}>Vehicle Test Report</button>
        <button onClick={() => navigate("/mechanic/apply-leave")}>Apply for Leave</button>
        <button onClick={() => navigate("/mechanic/logout")}>Logout</button>
      </div>

      {/* Right Content Area */}
      <div className="user-content-area">
        <div className="container">
          <h1>Welcom to Mechanic Dashboard</h1>
        </div>
      </div>
    </div>
  );
};

export default MechanicDashboard;