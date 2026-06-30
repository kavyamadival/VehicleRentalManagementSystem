import React from "react";
  import { useNavigate } from 'react-router-dom';
 

const AboutUs = () => {
    
    const navigate = useNavigate();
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
        <div style={styles.content}>
          <h1 style={styles.heading}>About Us</h1>
          <p style={styles.text}>
            Welcome to <strong>TravelisOn</strong>, your trusted vehicle management platform. 
            We aim to simplify vehicle bookings, management, and maintenance with an easy-to-use 
            system for Users, Owners, Admins, Drivers, and Mechanics.
          </p>

          <h2 style={styles.subHeading}>Our Mission</h2>
          <p style={styles.text}>
            Our mission is to provide a seamless and efficient vehicle management experience 
            for both travelers and service providers. Whether you need a 2-Wheeler, 4-Wheeler, 
            or Tempo Traveller, we ensure hassle-free bookings and secure transactions.
          </p>

          <h2 style={styles.subHeading}>Our Services</h2>
          <ul style={styles.list}>
            <li>Easy Vehicle Booking - Choose your ride in a few clicks.</li>
            <li>Real-Time Driver Availability - Know who’s ready to drive.</li>
            <li>Trip History & Payments - Track your travel records.</li>
            <li>Vehicle Maintenance Reports - Mechanics ensure road safety.</li>
            <li>Admin Dashboard & Analytics - Monitor system performance.</li>
          </ul>

          <h2 style={styles.subHeading}>Why Choose Us?</h2>
          <p style={styles.text}>
            - User-Friendly Interface  
            - Secure & Reliable Transactions  
            - Fast & Responsive Support  
            - Affordable Prices with Discounts  
          </p>

          <p style={styles.footer}>Thank you for choosing <strong>TravelisOn</strong>. Let’s make your travel mesmerizing!</p>
        </div>
      </div>
    </div>
    </div>
  );
};

// 🌟 Full-Screen Stylish Inline CSS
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
        backgroundColor:  'rgb(113, 101, 160)',
        padding: '25px 0',
        boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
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
  content: {
    maxWidth: "800px",
    padding: "40px",
    borderRadius: "10px",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    backdropFilter: "blur(10px)",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.3)",
    textAlign: "center",
    color: "#fff",
  },
  heading: {
    fontSize: "36px",
    fontWeight: "bold",
    marginBottom: "20px",
    color: "#FFD700",
    textTransform: "uppercase",
    letterSpacing: "2px",
  },
  subHeading: {
    fontSize: "24px",
    fontWeight: "600",
    marginTop: "20px",
    borderBottom: "2px solid #FFD700",
    paddingBottom: "5px",
    display: "inline-block",
  },
  text: {
    fontSize: "18px",
    lineHeight: "1.8",
    marginBottom: "20px",
    opacity: "0.9",
  },
  list: {
    textAlign: "left",
    fontSize: "18px",
    marginBottom: "20px",
    listStyleType: "square",
    paddingLeft: "20px",
    color: "#FFD700",
  },
  footer: {
    fontSize: "20px",
    fontWeight: "bold",
    marginTop: "30px",
    color: "#FFD700",
  },
};

export default AboutUs;
