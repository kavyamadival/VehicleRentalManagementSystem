import React, { useState } from "react";
import { useNavigate } from "react-router-dom";  // Add this import
import axios from "axios";

const Machanicapp = () => {
  const navigate = useNavigate();  // Initialize navigate

  const [formData, setFormData] = useState({
    fullName: "",
    age: "",
    email: "",
    phone: "",
    expertise: "",
    experience: "",
    certifications: null,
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
      await axios.post("http://localhost:5000/apply/mechanic", formDataToSend);
      alert("Mechanic application submitted successfully!");
      navigate("/");  // Redirect to home page after successful submission

    } catch (error) {
      alert("Error submitting mechanic application!");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🔧 Mechanic Application Form</h2>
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
        <select
          name="expertise"
          onChange={handleChange}
          required
          style={styles.input}
        >
          <option value="">Select Expertise</option>
          <option value="Two-Wheeler">Two-Wheeler</option>
          <option value="Four-Wheeler">Four-Wheeler</option>
          <option value="Both">Both</option>
        </select>
        <input
          type="number"
          name="experience"
          placeholder="Years of Experience"
          onChange={handleChange}
          required
          style={styles.input}
        />
        <label style={styles.label}>Upload Certifications (If Any)</label>
        <input
          type="file"
          name="certifications"
          accept=".pdf,.jpg,.jpeg,.png"
          onChange={handleChange}
          style={styles.fileInput}
        />
        <label style={styles.label}>Upload Resume (Optional)</label>
        <input
          type="file"
          name="resume"
          accept=".pdf,.doc,.docx"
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
    borderRadius: "10px",
    backgroundColor: "#f1f1f1",
    boxShadow: "0 0 15px rgba(0, 0, 0, 0.2)",
    textAlign: "center",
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
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "16px",
  },
  fileInput: {
    margin: "10px 0",
    padding: "10px",
  },
  label: {
    textAlign: "left",
    fontWeight: "bold",
    marginTop: "10px",
  },
  button: {
    backgroundColor: "#28a745",
    color: "white",
    padding: "12px",
    fontSize: "16px",
    borderRadius: "5px",
    marginTop: "15px",
    cursor: "pointer",
    border: "none",
  },
};

export default Machanicapp;