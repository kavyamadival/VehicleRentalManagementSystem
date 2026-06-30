import React, { useState } from "react";
 import { useNavigate } from 'react-router-dom';
    

const ContactUs = () => {
    const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
  };

  return (
    <div style={styles.container}>
    {/* Header */}
    <header style={styles.header}>
      <div style={styles.navContainer}>
        <h1 style={styles.logo}>Vehicle Management System</h1>
        <nav style={styles.nav}>
          <button onClick={() => navigate("/")} style={styles.navButton}>Home</button>
          <button onClick={() => navigate("/about")} style={styles.navButton}>About Us</button>
          <button onClick={() => navigate("/c")} style={styles.navButton}>Contact</button>
          
         {/* Join Our Team Dropdown */}
         <div style={styles.dropdown}>
              <button style={styles.dropdownButton}>Join Our Team ▼</button>
              
            
            </div>
            
          <button onClick={() => navigate("/login1")} style={styles.bookNowButton}>Book Now</button>
        </nav>
      </div>
    </header>
    <div style={styles.container}>
      <div style={styles.overlay}>
        <div style={styles.contentBox}>
          <h1 style={styles.heading}>Contact Us</h1>
          <p style={styles.text}>
            Need assistance? Get in touch with us through any of the methods below.
          </p>

          {/* Company Information */}
          <div style={styles.infoSection}>
            <h2 style={styles.subHeading}>Company Information</h2>
            <p><strong>Company Name:</strong> TravelisOn</p>
            <p><strong>Head Office:</strong> 123 Main Street, New York, NY 10001</p>
            <p><strong>Branch Office:</strong> 456 Elm Street, Los Angeles, CA 90001</p>
            <p><strong>Phone:</strong> +1 234 567 890</p>
            <p><strong>Email:</strong> support@travelison.com</p>
            <p><strong>Working Hours:</strong> Monday - Friday, 9:00 AM - 6:00 PM</p>
          </div>

          {/* Departmental Emails */}
          <div style={styles.infoSection}>
            <h2 style={styles.subHeading}>Departmental Contacts</h2>
            <p><strong>Customer Support:</strong> help@travelison.com</p>
            <p><strong>Partnerships:</strong> partners@travelison.com</p>
            <p><strong>Technical Support:</strong> tech@travelison.com</p>
          </div>

          {/* Social Media */}
          <div style={styles.infoSection}>
            <h2 style={styles.subHeading}>Follow Us</h2>
            <p><strong>Facebook:</strong> facebook.com/travelison</p>
            <p><strong>Twitter:</strong> twitter.com/travelison</p>
            <p><strong>LinkedIn:</strong> linkedin.com/company/travelison</p>
          </div>

          {/* FAQ Section */}
          <div style={styles.infoSection}>
            <h2 style={styles.subHeading}>Frequently Asked Questions (FAQ)</h2>
            <p><strong>Q:</strong> How can I book a vehicle?</p>
            <p><strong>A:</strong> You can book a vehicle through our website by selecting your preferred vehicle type.</p>

            <p><strong>Q:</strong> What are the payment options?</p>
            <p><strong>A:</strong> We accept credit/debit cards, PayPal, and online banking.</p>

            <p><strong>Q:</strong> How do I cancel my booking?</p>
            <p><strong>A:</strong> You can cancel your booking through your dashboard or contact customer support.</p>
          </div>

          {/* Contact Form */}
          <h2 style={styles.subHeading}>Send Us a Message</h2>
          <form onSubmit={handleSubmit} style={styles.form}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              style={styles.input}
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              style={styles.input}
            />
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
              style={styles.input}
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              required
              style={styles.textarea}
            />
            <button type="submit" style={styles.button}>Submit</button>
          </form>
        </div>
      </div>
    </div>
    </div>
  );
};

// Inline CSS for a Modern Design
const styles = {
    container: {
        minHeight: '100vh',
        background: 'linear-gradient(135deg,rgb(103, 55, 193), #26d0ce)',
        color: 'white',
        fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
        textAlign: 'center',
        padding: '0 20px',
      },
      header: {
        backgroundColor: 'rgb(113, 101, 160)',
        width: '100vw',
        padding: '25px 0',
        boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        left: 0,
        right: 0
      },
      
      navContainer: {
        display: 'flex',
        justifyContent: 'space-between',
        maxWidth: '1200px',
        margin: '0 auto',
        alignItems: 'center',
        flexWrap: 'wrap',
      },
      nav: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
      },
      logo: {
        margin: 0,
        fontSize: '28px',
        fontWeight: 600,
      },
      navButton: {
        backgroundColor: 'transparent',
        color: 'white',
        border: 'none',
        padding: '10px 15px',
        cursor: 'pointer',
        fontSize: '16px',
        transition: 'all 0.3s',
        borderRadius: '4px',
        ':hover': {
          backgroundColor: 'rgba(255,255,255,0.1)',
        },
      },
      bookNowButton: {
        backgroundColor: '#4CAF50',
        fontWeight: 'bold',
        padding: '10px 15px',
        borderRadius: '4px',
        border: 'none',
        cursor: 'pointer',
        color: 'white',
        transition: 'all 0.3s',
        ':hover': {
          backgroundColor: '#45a049',
        },
      },
      main: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '80vh',
        padding: '20px',
      },
      mainTitle: {
        fontSize: '3.5rem',
        marginBottom: '20px',
        textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
      },

  overlay: {
    width: "100%",
    height: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  contentBox: {
    maxWidth: "700px",
    width: "90%",
    padding: "40px",
    borderRadius: "12px",
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    backdropFilter: "blur(15px)",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.3)",
    textAlign: "center",
    color: "#fff",
  },
  heading: {
    fontSize: "34px",
    fontWeight: "bold",
    marginBottom: "15px",
    color: "#FFD700",
    textTransform: "uppercase",
  },
  subHeading: {
    fontSize: "22px",
    fontWeight: "bold",
    color: "#fff",
    marginTop: "20px",
    textAlign: "left",
  },
  text: {
    fontSize: "18px",
    marginBottom: "20px",
    opacity: "0.9",
    lineHeight: "1.6",
    textAlign: "left",
  },
  infoSection: {
    textAlign: "left",
    marginBottom: "20px",
    fontSize: "18px",
    color: "#fff",
    padding: "10px",
    borderBottom: "1px solid rgba(255, 255, 255, 0.3)",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  input: {
    width: "90%",
    padding: "12px",
    marginBottom: "15px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    fontSize: "16px",
    backgroundColor: "#fff",
  },
  textarea: {
    width: "90%",
    padding: "12px",
    marginBottom: "15px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    fontSize: "16px",
    backgroundColor: "#fff",
    minHeight: "120px",
  },
  button: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#FFD700",
    color: "#000",
    border: "none",
    borderRadius: "5px",
    fontSize: "18px",
    cursor: "pointer",
    transition: "background-color 0.3s ease",
  },
};

export default ContactUs;
