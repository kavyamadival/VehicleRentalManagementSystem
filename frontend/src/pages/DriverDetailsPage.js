import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const DriverDetailsPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    licenseNo: "",
    expiryYear: "",
    expertise: "",
    mobile: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Driver details submitted successfully!");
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
      backgroundColor: 'rgb(146, 98, 169)',
      padding: '20px',
      color: 'white',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      boxShadow: '2px 0 5px rgba(0,0,0,0.2)',
    },
    button: {
      backgroundColor: 'white',
      color: '#black',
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
      backgroundColor: 'rgb(187, 200, 213)',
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
      backgroundColor: 'rgb(146, 98, 169)',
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
    <div style={styles.container}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        
        <button style={styles.button} onClick={() => navigate("/driver/details")}>Enter Driver Details</button>
        <button style={styles.button} onClick={() => navigate("/driver/leave")}>Apply for Leave</button>
        <button style={styles.button} onClick={() => navigate("/logout")}>Logout</button>
      </div>

      {/* Content Area */}
      <div style={styles.contentArea}>
        <div style={styles.formContainer}>
          <h2 style={{ color: '#5A4FCF' }}>Enter Driver Details</h2>
          <form onSubmit={handleSubmit}>
            <input type="text" name="name" placeholder="Name" style={styles.input} onChange={handleChange} required />
            <input type="number" name="age" placeholder="Age" style={styles.input} onChange={handleChange} required />
            <input type="text" name="licenseNo" placeholder="License Number" style={styles.input} onChange={handleChange} required />
            <input type="number" name="expiryYear" placeholder="Expiry Year of License" style={styles.input} onChange={handleChange} required />
            <input type="text" name="expertise" placeholder="Expertised Driver For" style={styles.input} onChange={handleChange} required />
            <input type="text" name="mobile" placeholder="Mobile Number" style={styles.input} onChange={handleChange} required />
            <button type="submit" style={styles.submitButton} onMouseOver={(e) => e.target.style.backgroundColor = '#4a3fb3'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#5A4FCF'}>
              Done
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DriverDetailsPage;
