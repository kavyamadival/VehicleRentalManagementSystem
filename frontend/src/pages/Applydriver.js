import React, { useState } from "react";
import { useNavigate } from "react-router-dom";  // Import navigate
import axios from "axios";  // Import axios




const DriverApplicationForm = () => {
    const navigate = useNavigate();  
  const [formData, setFormData] = useState({
    fullName: "",
    age: "",
    email: "",
    phone: "",
    experience: "",
    license: null,
    resume: null,
  });

  
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataToSend = new FormData();
    Object.keys(formData).forEach((key) => {
      formDataToSend.append(key, formData[key]);
    });

    try {
      await axios.post("http://localhost:5000/apply/driver", formDataToSend);
      alert("Driver application submitted successfully!");
      navigate("/"); // Redirect to admin driver list
    } catch (error) {
      alert("Error submitting application!");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🚗 Driver Application Form</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="number"
          name="age"
          placeholder="Age"
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="number"
          name="experience"
          placeholder="Driving Experience (Years)"
          onChange={handleChange}
          required
          style={styles.input}
        />
        <label style={styles.label}>Upload License (PDF/Image)</label>
        <input
          type="file"
          name="license"
          accept=".pdf, .jpg, .jpeg, .png"
          onChange={handleChange}
          required
          style={styles.fileInput}
        />
        <label style={styles.label}>Upload Resume (Optional)</label>
        <input
          type="file"
          name="resume"
          accept=".pdf, .doc, .docx"
          onChange={handleChange}
          style={styles.fileInput}
        />
        <button type="submit" style={styles.button}>Submit</button>
      </form>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "500px",
    margin: "50px auto",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 0 15px rgba(0, 0, 0, 0.2)",
    textAlign: "center",
    backgroundColor: "#f9f9f9",
  },
  heading: {
    marginBottom: "20px",
    color: "#333",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  input: {
    padding: "12px",
    margin: "10px 0",
    border: "1px solid #ccc",
    borderRadius: "5px",
    fontSize: "16px",
  },
  fileInput: {
    margin: "10px 0",
    padding: "10px",
  },
  label: {
    textAlign: "left",
    fontSize: "14px",
    fontWeight: "bold",
    marginTop: "10px",
  },
  button: {
    backgroundColor: "#007bff",
    color: "#fff",
    padding: "12px",
    fontSize: "16px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "15px",
  },
};

export default DriverApplicationForm;
