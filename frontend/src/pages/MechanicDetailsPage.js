import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/user-module.css';

const MechanicDetailsPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
    phone: "",
    expertise: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Mechanic details submitted successfully!");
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
          <h2>Mechanic Details</h2>
          <form onSubmit={handleSubmit}>
            <input type="text" name="name" placeholder="Name" onChange={handleChange} required />
            <input type="number" name="age" placeholder="Age" onChange={handleChange} required />
            <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
            <input type="text" name="phone" placeholder="Phone Number" onChange={handleChange} required />
            <input type="text" name="expertise" placeholder="Expertise in Vehicle Repair" onChange={handleChange} required />
            <button type="submit">Done</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default MechanicDetailsPage;