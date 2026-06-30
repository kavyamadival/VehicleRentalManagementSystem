import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/user-module.css';

const FourWheelerSelection = () => {
  const navigate = useNavigate();
  const vehicles = [
    { name: "Innova", price: 8000 },
    { name: "Swift", price: 5000 },
    { name: "Jeep", price: 5500 },
    { name: "Omni", price: 3000 },
  ];

  return (
    <div className="user-module-container">
      {/* Left Sidebar */}
      <div className="user-sidebar">
        <button onClick={() => navigate("/user/details")}>User Details</button>
        <button onClick={() => navigate("/select-vehicle")}>Select Vehicle</button>
        <button onClick={() => navigate("/payment")}>Payment</button>
        <button onClick={() => navigate("/final-page")}>Final Page</button>
      </div>

      {/* Right Content Area */}
      <div className="user-content-area">
        <h2>Select Your 4-Wheeler</h2>
        <div className="vehicle-grid">
          {vehicles.map((car) => (
            <button key={car.name} className="vehicle-card" onClick={() => navigate("/payment", { state: car })}>
              <p>{car.name} - ₹{car.price}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FourWheelerSelection;