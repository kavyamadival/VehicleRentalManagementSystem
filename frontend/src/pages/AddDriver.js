import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/user-module.css';

const AddDriver = () => {
  const [driver, setDriver] = useState({
    name: "",
    email: "",
    mobile: "",
    license: "",
    salary: "",
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setDriver({ ...driver, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/api/add-driver", driver);
      setMessage(response.data.message);
      setTimeout(() => navigate("/admin/dashboard"), 2000);
    } catch (error) {
      console.error("Error adding driver:", error);
      setMessage("Failed to add driver.");
    }
  };

  return (
    <div className="user-module-container">
      {/* Left Sidebar */}
      <div className="user-sidebar">
        <button onClick={() => navigate("/admin/dashboard")}>Dashboard</button>
        <button onClick={() => navigate("/admin/add-driver")}>Add Driver</button>
        <button onClick={() => navigate("/admin/add-mechanic")}>Add Mechanic</button>
        <button onClick={() => navigate("/admin/check-user-details")}>Check User Details</button>
        <button onClick={() => navigate("/admin/owner-salary")}>Salary to Owner</button>
      </div>

      {/* Right Content Area */}
      <div className="user-content-area">
        <div className="container">
          <h2>Add Driver</h2>
          {message && <p>{message}</p>}
          <form onSubmit={handleSubmit}>
            <input type="text" name="name" placeholder="Name" onChange={handleChange} required />
            <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
            <input type="text" name="mobile" placeholder="Mobile No" onChange={handleChange} required />
            <input type="text" name="license" placeholder="License No" onChange={handleChange} required />
            <input type="number" name="salary" placeholder="Salary" onChange={handleChange} required />
            <button type="submit">Add Driver</button>
          </form>
          <button onClick={() => navigate("/admin/dashboard")}>Back to Dashboard</button>
        </div>
      </div>
    </div>
  );
};

export default AddDriver;