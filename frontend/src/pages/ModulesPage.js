import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/modules.css';

const ModulesPage = () => {
  const navigate = useNavigate();
  
  return (
    <div className="container" data-page="modules">
      <h2>Select Your Module</h2>
      <div className="module-container">
        {["Admin", "Owner", "User", "Receptionist", "Driver", "Mechanic"].map((module) => (
          <button key={module} className="module-button" onClick={() => navigate(`/${module.toLowerCase()}`)}>
            {module}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ModulesPage;