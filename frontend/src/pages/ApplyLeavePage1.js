import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/user-module.css';

const ApplyLeavePage1 = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    applyDate: "",
    fromDate: "",
    toDate: "",
    numberOfDays: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Leave applied successfully!");
    navigate("/mechanic/dashboard");
  };

  return (
    <div className="user-module-container">
      {/* Left Sidebar */}
      <div className="user-sidebar">
        <button onClick={() => navigate("/mechanic/dashboard")}>Dashboard</button>
        <button onClick={() => navigate("/mechanic/details")}>Enter Mechanic details</button>
        <button onClick={() => navigate("/mechanic/vehicle-test-report")}>Vehicle Test Report</button>
        <button onClick={() => navigate("/mechanic/apply-leave")}>Apply for Leave</button>
        <button onClick={() => navigate("/mechanic/logout")}>Logout</button>
      </div>

      {/* Right Content Area */}
      <div className="user-content-area">
        <div className="container">
          <h2>Apply for Leave</h2>
          <form onSubmit={handleSubmit}>
            <label> </label>
            <input type="date" name="fromDate" placeholder="from date" onChange={handleChange} required />
            <input type="number" name="numberOfDays" placeholder="Number of Days" onChange={handleChange} required />
            <button type="submit">Apply</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ApplyLeavePage1;