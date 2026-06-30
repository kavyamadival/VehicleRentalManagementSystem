import React from "react";
import { useNavigate } from "react-router-dom";

const JobWithUs = () => {
  const navigate = useNavigate();

  const containerStyle = {
    maxWidth: "800px",
    margin: "50px auto",
    padding: "20px",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
  };

  const headingStyle = {
    fontSize: "32px",
    fontWeight: "bold",
    marginBottom: "20px",
    color: "#333",
  };

  const jobBoxStyle = {
    backgroundColor: "#f8f9fa",
    padding: "20px",
    margin: "15px 0",
    borderRadius: "8px",
    boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.1)",
    textAlign: "left",
  };

  const titleStyle = {
    fontSize: "22px",
    fontWeight: "bold",
    color: "#444",
  };

  const descriptionStyle = {
    fontSize: "16px",
    color: "#666",
    margin: "10px 0",
  };

  const buttonStyle = {
    display: "inline-block",
    padding: "10px 20px",
    fontSize: "16px",
    fontWeight: "bold",
    color: "#fff",
    backgroundColor: "#007bff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "10px",
    textDecoration: "none",
  };

  return (
    <div style={containerStyle}>
      <h2 style={headingStyle}>Join Our Team</h2>

      {/* Driver Job */}
      <div style={jobBoxStyle}>
        <h3 style={titleStyle}>Driver Job</h3>
        <p style={descriptionStyle}>
          Join our team as a professional driver. Flexible work hours, great pay, and exciting opportunities.
        </p>
        <button style={buttonStyle} onClick={() => navigate("/driver")}>
          Apply Now
        </button>
      </div>

      {/* Mechanic Job */}
      <div style={jobBoxStyle}>
        <h3 style={titleStyle}>Mechanic Job</h3>
        <p style={descriptionStyle}>
          We are looking for skilled mechanics to keep our vehicles in top condition. Competitive salary and benefits.
        </p>
        <button style={buttonStyle} onClick={() => navigate("/ma")}>
          Apply Now
        </button>
      </div>
    </div>
  );
};

export default JobWithUs;
