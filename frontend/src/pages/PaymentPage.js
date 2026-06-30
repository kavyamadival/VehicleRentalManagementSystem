import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../styles/user-module.css';

const PaymentPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const vehicle = location.state;

  if (!vehicle) {
    navigate("/");
    return null;
  }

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
        <h2>Payment Page</h2>
        <p><strong>Vehicle:</strong> {vehicle.name}</p>
        <p><strong>Amount:</strong> ₹{vehicle.price}</p>
        <button onClick={() => navigate("/payment-success", { state: vehicle })}>Pay Now</button>
      </div>
    </div>
  );
};

export default PaymentPage;