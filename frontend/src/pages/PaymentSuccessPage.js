import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../styles/user-module.css';

const PaymentSuccessPage = () => {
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
        <h2>Payment Successful</h2>
        <p><strong>Vehicle:</strong> {vehicle.name}</p>
        <p><strong>Amount Paid:</strong> ₹{vehicle.price}</p>
        <p>Payment has been completed successfully!</p>
        <button onClick={() => navigate("/final-page")}>Done</button>
      </div>
    </div>
  );
};

export default PaymentSuccessPage;