import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/user-module.css';

const TempoTravellerSelection = () => {
  const navigate = useNavigate();
  const vehicles = [
    { name: "9 Seater", price: 5000},
    { name: "12 Seater", price: 6000 },
    { name: "24 Seater", price: 7000 },
    { name: "26 Seater", price: 9000 },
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
        <h2>Select Your Tempo Traveller</h2>
        <div className="vehicle-grid">
          {vehicles.map((bus) => (
            <button key={bus.name} className="vehicle-card" onClick={() => navigate("/payment", { state: bus })}>
              <p>{bus.name} - ₹{bus.price}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TempoTravellerSelection;