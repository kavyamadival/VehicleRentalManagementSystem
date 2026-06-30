import React from 'react';
import { useNavigate } from 'react-router-dom';

const sidebarStyle = {
  height: '100vh',
  width: '250px',
  position: 'fixed',
  top: 0,
  left: 0,
  backgroundColor: 'rgb(146, 98, 169)',
  padding: '20px 0',
  color: '#ffffff',
  fontFamily: 'Arial, sans-serif',
  boxShadow: '2px 0 5px rgba(0, 0, 0, 0.1)',
  display: 'flex',
  flexDirection: 'column'
};

const linkStyle = {
  padding: '12px 20px',
  textDecoration: 'none',
  color: 'black',
  display: 'block',
  margin: '8px 15px',
  borderRadius: '6px',
  backgroundColor: 'white',  // Solid white background
  border: '1px solid white', // Solid white border
  textAlign: 'center',
  fontWeight: '500',
  fontSize: '15px',
  transition: 'all 0.2s ease' // Smooth transition for hover effects
};

const hoverStyle = {
  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)', // Subtle shadow on hover
  transform: 'translateY(-2px)' // Slight lift effect
};

// Example React component using these styles
function Sidebar() {
  return (
    <div style={sidebarStyle}>
      <h2 style={{ 
        padding: '0 20px 20px',
        margin: '0 0 15px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
        width: '100%',
        textAlign: 'center',
        fontSize: '20px',
        color: 'white'
      }}>
        Main Menu
      </h2>
      <nav>
        <a 
          href="#dashboard" 
          style={linkStyle}
          onMouseEnter={(e) => Object.assign(e.target.style, hoverStyle)}
          onMouseLeave={(e) => {
            e.target.style.boxShadow = 'none';
            e.target.style.transform = 'translateY(0)';
          }}
        >
          Dashboard
        </a>
        <a 
          href="#profile" 
          style={linkStyle}
          onMouseEnter={(e) => Object.assign(e.target.style, hoverStyle)}
          onMouseLeave={(e) => {
            e.target.style.boxShadow = 'none';
            e.target.style.transform = 'translateY(0)';
          }}
        >
          Profile
        </a>
        <a 
          href="#settings" 
          style={linkStyle}
          onMouseEnter={(e) => Object.assign(e.target.style, hoverStyle)}
          onMouseLeave={(e) => {
            e.target.style.boxShadow = 'none';
            e.target.style.transform = 'translateY(0)';
          }}
        >
          Settings
        </a>
      </nav>
    </div>
  );
}



const UserDashboardSidebar = () => {
  const navigate = useNavigate();

  const handleHover = (e, isHover) => {
    e.target.style.backgroundColor = isHover ? hoverStyle.backgroundColor : 'transparent';
  };

  const navItems = [
    { name: 'Book a Trip', path: '/UserDetailsPage' },
    { name: 'My Trips', path: '/mo' },
    { name: 'Payments', path: '/pa' },
    { name: 'Profile', path: '/pro' },
    { name: 'Logout', path: '/' }
  ];

  return (
    <div style={sidebarStyle}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}></h2>
      {navItems.map((item, index) => (
        <div
          key={index}
          style={linkStyle}
          onMouseEnter={(e) => handleHover(e, true)}
          onMouseLeave={(e) => handleHover(e, false)}
          onClick={() => navigate(item.path)}
        >
          {item.name}
        </div>
      ))}
    </div>
  );
};

export default UserDashboardSidebar;
