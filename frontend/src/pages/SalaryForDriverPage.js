import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/user-module.css";

const SalaryForDriverPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [salary, setSalary] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simulating API success response
    setMessage("✅ Salary sent to Driver!");

    // Redirect after 2 seconds
    setTimeout(() => {
      setMessage(""); // Clear message before navigating
      navigate(-1); // Redirects to the previous page
    }, 2000);
  };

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
          <h2>Salary for Driver</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Name of Driver"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="Driver's Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="number"
              placeholder="Salary Amount"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              required
            />
            <button type="submit">Send</button>
          </form>
          {message && <p style={{ color: "green", fontWeight: "bold" }}>{message}</p>}
        </div>
      </div>
    </div>
  );
};

export default SalaryForDriverPage;
