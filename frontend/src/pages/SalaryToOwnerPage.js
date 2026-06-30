import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/user-module.css';

const SalaryToOwnerPage = () => {
  const [amount, setAmount] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Salary sent successfully!");
    navigate("/admin/dashboard");
  };

  return (
    <div className="user-module-container">
      {/* Left Sidebar */}
      <div className="user-sidebar">
        <button onClick={() => navigate("/admin/dashboard")}>Dashboard</button>
        <button onClick={() => navigate("/admin/todays-graph")}>Today's Graph</button>
        <button onClick={() => navigate("/admin/add-driver")}>Add Driver</button>
        <button onClick={() => navigate("/admin/add-mechanic")}>Add Mechanic</button>
        <button onClick={() => navigate("/admin/check-user-details")}>Check User Details</button>
        <button onClick={() => navigate("/admin/owner-salary")}>Salary to Owner</button>
      </div>

      {/* Right Content Area */}
      <div className="user-content-area">
        <div className="container">
          <h2>Salary to Owner</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter salary amount"
              required
            />
            <input
              type="text"
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
              placeholder="Enter account number"
              required
            />
            <button type="submit">Send</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SalaryToOwnerPage;