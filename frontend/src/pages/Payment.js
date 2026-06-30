import React, { useEffect, useState } from 'react';
import Sidebar from './Sidebar'; // Adjust the path if Sidebar is located elsewhere

const PaymentHistory = () => {
  const [paidTrips, setPaidTrips] = useState([]);

  useEffect(() => {
    const storedTrips = JSON.parse(localStorage.getItem('myTrips')) || [];
    const paidOnly = storedTrips.filter(trip => trip.status === 'Paid');
    setPaidTrips(paidOnly);
  }, []);

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      <div style={{ padding: '30px', maxWidth: '900px', margin: 'auto', width: '100%' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Payment History</h2>
        {paidTrips.length === 0 ? (
          <p>No payment records found.</p>
        ) : (
          paidTrips.map((trip, index) => (
            <div
              key={index}
              style={{
                border: '1px solid #ccc',
                borderRadius: '10px',
                padding: '15px',
                marginBottom: '20px',
                backgroundColor: '#f5fff6'
              }}
            >
              <h3>{trip.vehicle?.name || 'Unknown Vehicle'}</h3>
              <p><strong>Type:</strong> {trip.type || 'N/A'}</p>
              <p><strong>Specs:</strong> {trip.vehicle?.specs || 'N/A'}</p>
              <p><strong>Price Paid:</strong> ₹{trip.vehicle?.price || '0'}</p>
              <p><strong>Booked on:</strong> {trip.date ? new Date(trip.date).toLocaleString() : 'N/A'}</p>
              <p style={{ color: 'green' }}><strong>Status:</strong> Paid ✅</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default PaymentHistory;
