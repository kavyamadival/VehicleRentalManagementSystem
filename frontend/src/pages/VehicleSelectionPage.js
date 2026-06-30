import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const VehicleSelectionPage = () => {
  const navigate = useNavigate();
  const [selectedVehicleType, setSelectedVehicleType] = useState(null);

  // Vehicle data
  const vehicleTypes = {
    '4-wheeler': [
      { name: "Innova", price: 8000 },
      { name: "Swift", price: 5000 },
      { name: "Jeep", price: 5500 },
      { name: "Omni", price: 3000 },
    ],
    'tempo-traveller': [
      { name: "9 Seater", price: 5000 },
      { name: "12 Seater", price: 6000 },
      { name: "24 Seater", price: 7000 },
      { name: "26 Seater", price: 9000 },
    ]
  };

  const handleVehicleSelect = (vehicle) => {
    navigate("/payment", { state: vehicle });
  };

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      backgroundColor: '#f5f5f5'
    }}>
      {/* Left Sidebar */}
      <div style={{
        width: '200px',
        backgroundColor: '#2c3e50',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
      }}>
        <button 
          onClick={() => navigate("/user/details")}
          style={{
            padding: '10px',
            backgroundColor: '#34495e',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            textAlign: 'left'
          }}
        >
          User Details
        </button>
        <button 
          onClick={() => navigate("/select-vehicle")}
          style={{
            padding: '10px',
            backgroundColor: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            textAlign: 'left'
          }}
        >
          Select Vehicle
        </button>
        <button 
          onClick={() => navigate("/payment")}
          style={{
            padding: '10px',
            backgroundColor: '#34495e',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            textAlign: 'left'
          }}
        >
          Payment
        </button>
        <button 
          onClick={() => navigate("/final-page")}
          style={{
            padding: '10px',
            backgroundColor: '#34495e',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            textAlign: 'left'
          }}
        >
          Final Page
        </button>
      </div>

      {/* Right Content Area */}
      <div style={{
        flex: 1,
        padding: '30px'
      }}>
        {!selectedVehicleType ? (
          <>
            <h2 style={{
              marginBottom: '25px',
              color: '#333',
              textAlign: 'center'
            }}>Select Your Vehicle Type</h2>
            
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '20px'
            }}>
              <button 
                onClick={() => setSelectedVehicleType('4-wheeler')}
                style={{
                  padding: '15px 30px',
                  backgroundColor: '#3498db',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '16px',
                  cursor: 'pointer',
                  minWidth: '200px'
                }}
              >
                4-Wheeler
              </button>
              <button 
                onClick={() => setSelectedVehicleType('tempo-traveller')}
                style={{
                  padding: '15px 30px',
                  backgroundColor: '#3498db',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '16px',
                  cursor: 'pointer',
                  minWidth: '200px'
                }}
              >
                Tempo Traveller
              </button>
            </div>
          </>
        ) : (
          <>
            <button 
              onClick={() => setSelectedVehicleType(null)}
              style={{
                padding: '8px 15px',
                backgroundColor: 'transparent',
                color: '#3498db',
                border: 'none',
                cursor: 'pointer',
                marginBottom: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}
            >
              <span style={{ fontSize: '18px' }}>←</span> Back
            </button>
            
            <h2 style={{
              marginBottom: '25px',
              color: '#333',
              textAlign: 'center'
            }}>
              Select Your {selectedVehicleType === '4-wheeler' ? '4-Wheeler' : 'Tempo Traveller'}
            </h2>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
              gap: '20px'
            }}>
              {vehicleTypes[selectedVehicleType].map((vehicle) => (
                <button 
                  key={vehicle.name}
                  onClick={() => handleVehicleSelect(vehicle)}
                  style={{
                    padding: '20px',
                    backgroundColor: 'white',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    transition: 'transform 0.2s',
                    ':hover': {
                      transform: 'translateY(-5px)',
                      boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
                    }
                  }}
                >
                  <p style={{
                    fontSize: '18px',
                    fontWeight: 'bold',
                    marginBottom: '5px'
                  }}>{vehicle.name}</p>
                  <p style={{ color: '#27ae60' }}>₹{vehicle.price}</p>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default VehicleSelectionPage;