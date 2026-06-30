import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/user-module.css';

const ApplyLeavePage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ fromDate: "", toDate: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (new Date(formData.toDate) < new Date(formData.fromDate)) {
      alert("Leave To Date cannot be earlier than From Date!");
      return;
    }

    alert(`Leave Applied Successfully! From: ${formData.fromDate} To: ${formData.toDate}`);
    navigate("/driver/dashboard");
  };
   // Inline CSS styles
   const styles = {
    container: {
      display: 'flex',
      height: '100vh',
      backgroundColor: '#f4f4f9',
      fontFamily: 'Arial, sans-serif',
    },
    sidebar: {
      width: '250px',
      backgroundColor: '#5A4FCF',
      padding: '20px',
      color: 'white',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      boxShadow: '2px 0 5px rgba(0,0,0,0.2)',
    },
    button: {
      backgroundColor: 'white',
      color: '#5A4FCF',
      border: 'none',
      padding: '12px',
      width: '100%',
      margin: '10px 0',
      cursor: 'pointer',
      fontSize: '16px',
      borderRadius: '5px',
      fontWeight: 'bold',
      transition: '0.3s',
    },
    buttonHover: {
      backgroundColor: '#4a3fb3',
      color: 'white',
    },
    contentArea: {
      flex: 1,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
    },
    formContainer: {
      width: '400px',
      backgroundColor: 'white',
      padding: '30px',
      boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
      borderRadius: '10px',
      textAlign: 'center',
    },
    input: {
      width: '100%',
      padding: '10px',
      margin: '10px 0',
      border: '1px solid #ccc',
      borderRadius: '5px',
      fontSize: '16px',
    },
    submitButton: {
      backgroundColor: '#5A4FCF',
      color: 'white',
      border: 'none',
      padding: '12px',
      width: '100%',
      cursor: 'pointer',
      fontSize: '16px',
      borderRadius: '5px',
      fontWeight: 'bold',
      transition: '0.3s',
    },
  };

  return (
    <div className="user-module-container">
      {/* Left Sidebar */}
      <div className="user-sidebar">
        <button onClick={() => navigate("/driver/dashboard")}>Dashboard</button>
        <button onClick={() => navigate("/driver/details")}>Enter Driver Details</button>
        <button onClick={() => navigate("/driver/leave")}>Apply for Leave</button>
        <button onClick={() => navigate("/logout")}>Logout</button>
      </div>

      {/* Right Content Area */}
      <div className="user-content-area">
        <div className="container">
          <h2>Apply for Leave</h2>
          <form onSubmit={handleSubmit}>
            <input type="date" name="fromDate" onChange={handleChange} required />

            <input type="number" name="numberOfDays" placeholder="Number of Days" onChange={handleChange} required />

            <button type="submit">Apply</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ApplyLeavePage;