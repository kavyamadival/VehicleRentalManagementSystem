import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/user-module.css';

const ProvideSalaryPage = () => {
  const navigate = useNavigate();

  return (
    <div className="user-module-container">
      {/* Left Sidebar */}
      <div className="user-sidebar">
        <button onClick={() => navigate("/owner/dashboard")}>Dashboard</button>
        <button onClick={() => navigate("/owner/check-user-details")}>Check User Details</button>
        <button onClick={() => navigate("/owner/check-driver-details")}>Check Driver Details</button>
        <button onClick={() => navigate("/owner/check-mechanic-details")}>Check Mechanic Details</button>
        <button onClick={() => navigate("/owner/provide-salary")}>Provide Salary</button>
      </div>

      {/* Right Content Area */}
      <div className="user-content-area">
        <div className="container">
          <h2>Provide Salary</h2>
          <button onClick={() => navigate("/owner/salary-driver")}>Salary for Driver</button>
          <button onClick={() => navigate("/owner/salary-mechanic")}>Salary for Mechanic</button>
          <button onClick={() => navigate("/")}>Back to Home</button>
        </div>
      </div>
    </div>
  );
};

export default ProvideSalaryPage;