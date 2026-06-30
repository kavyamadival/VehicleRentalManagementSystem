import React from 'react';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  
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
            <button onClick={() => navigate("/job")} style={styles.navButton}>Job with Us</button>
            
          
            <button onClick={() => navigate("/login1")} style={styles.bookNowButton}>Book Now</button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main style={styles.main}>
        <h1 style={styles.mainTitle}>Premium Fleet Solutions</h1>
        <p style={styles.description}>
          Efficient vehicle management for businesses and individuals. 
          Book, track, and maintain your fleet with ease.
        </p>
        <div style={styles.buttonGroup}>
          <button onClick={() => navigate("/login1")} style={styles.primaryButton}>
            Book a Vehicle
          </button>
          <button onClick={() => navigate("/staff")} style={styles.secondaryButton}>
            Staff Login
          </button>
        </div>
        
        {/* Professional Opportunities Section */}
        <div style={styles.professionalSection}>
          <h2 style={styles.sectionTitle}>Professional Opportunities</h2>
          <div style={styles.professionalButtons}>
            <button 
              onClick={() => navigate("drive")} 
              style={styles.professionalButton}
            >
              <span style={styles.buttonIcon}></span> Drive With Us
            </button>
            <button 
              onClick={() => navigate("mechanic")} 
              style={styles.professionalButton}
            >
              <span style={styles.buttonIcon}></span> Mechanic Careers
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer style={styles.footer}>
        <p>© {new Date().getFullYear()} Vehicle Management System. All rights reserved.</p>
        <div style={styles.footerLinks}>
          <button onClick={() => navigate("/apply/driver")} style={styles.footerLink}>
            Driver Applications
          </button>
          <button onClick={() => navigate("/apply/mechanic")} style={styles.footerLink}>
            Mechanic Applications
          </button>
        </div>
      </footer>
    </div>
  );
};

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
  description: {
    fontSize: '1.2rem',
    maxWidth: '600px',
    marginBottom: '40px',
    lineHeight: 1.6,
  },
  buttonGroup: {
    display: 'flex',
    gap: '15px',
    marginBottom: '50px',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  primaryButton: {
    padding: '15px 30px',
    fontSize: '1.1rem',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    fontWeight: 'bold',
    boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
    transition: 'all 0.3s',
    ':hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 6px 12px rgba(0,0,0,0.3)',
    },
  },
  secondaryButton: {
    padding: '15px 30px',
    fontSize: '1.1rem',
    backgroundColor: 'transparent',
    color: 'white',
    border: '2px solid white',
    borderRadius: '50px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'all 0.3s',
    ':hover': {
      backgroundColor: 'rgba(255,255,255,0.1)',
    },
  },
  professionalSection: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: '30px',
    borderRadius: '10px',
    marginTop: '40px',
    maxWidth: '800px',
    width: '100%',
  },
  sectionTitle: {
    fontSize: '2rem',
    marginBottom: '20px',
  },
  professionalButtons: {
    display: 'flex',
    gap: '20px',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  professionalButton: {
    padding: '15px 25px',
    fontSize: '1rem',
    backgroundColor: 'rgba(0,0,0,0.3)',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    transition: 'all 0.3s',
    ':hover': {
      backgroundColor: 'rgba(0,0,0,0.5)',
      transform: 'translateY(-3px)',
    },
  },
  buttonIcon: {
    fontSize: '1.5rem',
  },
  footer: {
    backgroundColor: 'rgba(0,0,0,0.8)',
    padding: '30px 0',
    textAlign: 'center',
  },
  footerLinks: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    marginTop: '15px',
    flexWrap: 'wrap',
  },
  footerLink: {
    backgroundColor: 'transparent',
    color: 'white',
    border: 'none',
    cursor: 'pointer',
    textDecoration: 'underline',
    ':hover': {
      color: '#4CAF50',
    },
  },
  /* Dropdown Styles */
  dropdown: {
    position: 'relative',
    display: 'inline-block',
  },
  dropdownButton: {
    backgroundColor: 'transparent',
    color: 'white',
    padding: '10px 15px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '16px',
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    ':hover': {
      backgroundColor: 'rgba(255,255,255,0.1)',
    },
  },
  dropdownContent: {
    display: 'none',
    position: 'absolute',
    backgroundColor: '#f9f9f9',
    minWidth: '160px',
    boxShadow: '0px 8px 16px 0px rgba(0,0,0,0.2)',
    zIndex: 1,
    right: 0,
    borderRadius: '4px',
    overflow: 'hidden',
  },
  dropdownItem: {
    color: '#333',
    padding: '12px 16px',
    textDecoration: 'none',
    display: 'block',
    width: '100%',
    textAlign: 'left',
    border: 'none',
    backgroundColor: 'white',
    cursor: 'pointer',
    fontSize: '14px',
    ':hover': {
      backgroundColor: '#f1f1f1',
    },
  },
  icon: {
    marginRight: '8px',
  },
  /* Show dropdown on hover */
  dropdown: {
    ':hover $dropdownContent': {
      display: 'block',
    },
  },
};

export default HomePage;