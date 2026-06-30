import React, { useState } from 'react';

const SinglePageBooking = () => {
  const [step, setStep] = useState(1);
  const [selectedVehicleType, setSelectedVehicleType] = useState(null);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const vehicleTypes = ['4-Wheeler', 'Tempo Traveller'];

  const vehicles = {
    '4-Wheeler': [
      { id: 1, name: 'Maruti Swift', price: 1000, image: 'https://th.bing.com/th/id/OIP.ZTFUnaW-jPgfnEwkSLqIxQHaEM?w=316&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3', specs: 'Petrol, 5 Seater' },
      { id: 2, name: 'Hyundai Creta', price: 1500, image: 'https://th.bing.com/th/id/OIP.EEJPqrt1uyTgulWX20F9aAHaE8?rs=1&pid=ImgDetMain', specs: 'Diesel, 5 Seater' },
      { id: 3, name: 'Toyota Innova Crysta', price: 1800, image: 'https://th.bing.com/th?id=OIF.DIoIUCs321YrN7sA%2b95cJw&rs=1&pid=ImgDetMain&o=7&rm=3', specs: 'Diesel, 7 Seater' },
      { id: 4, name: 'Tata Nexon', price: 1200, image: 'https://th.bing.com/th/id/OIP.tzLaL75dYORbSlSqBwdotwHaEQ?w=317&h=182&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3', specs: 'Petrol, 5 Seater' },
      { id: 5, name: 'Mahindra XUV700', price: 1600, image: 'https://th.bing.com/th/id/OIP.DPHApwO_rTUIx7FSBpFA2QHaE8?rs=1&pid=ImgDetMain', specs: 'Diesel, 7 Seater' }
    ],
    'Tempo Traveller': [
      { id: 1, name: 'Force Traveller 12 Str', price: 2000, image: 'https://5.imimg.com/data5/ANDROID/Default/2023/8/332345069/SB/RA/OD/64144075/product-jpeg.jpg', specs: 'Diesel, 12 Seater' },
      { id: 2, name: 'Mahindra Tourister', price: 2200, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPNsU2x9GtJe4jJhoevy4HI1muQ3GB71ca3w&s', specs: 'Diesel, 9 Seater' },
      { id: 3, name: 'Tata Winger', price: 2100, image: 'https://www.dialcabs.com/assets/images/14-seater-tempo-traveller-2x1-rental.jpg', specs: 'Diesel, 13 Seater' },
      { id: 4, name: 'Eicher Skyline Pro', price: 2500, image: 'https://www.dialcabs.com/assets/images/14-seater-tempo-traveller-2x1-rental.jpg', specs: 'Diesel, 14 Seater' },
      { id: 5, name: 'Ashok Leyland Dost Traveller', price: 2400, image: 'data:image/jpeg;base64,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', specs: 'Diesel, 11 Seater' }
    ]
  };

  const handleVehicleTypeSelect = (type) => {
    setSelectedVehicleType(type);
    setStep(2);
  };

  const handleVehicleSelect = (vehicle) => {
    setSelectedVehicle(vehicle);
    setStep(3);
  };

  const handlePayment = () => {
    if (!selectedVehicle || !selectedVehicleType) {
      alert("Please select a vehicle and type first!");
      return;
    }

    const newTrip = {
      vehicle: selectedVehicle,
      type: selectedVehicleType,
      date: new Date().toISOString(),
      status: 'Paid'
    };

    const trips = JSON.parse(localStorage.getItem('myTrips')) || [];
    trips.push(newTrip);
    localStorage.setItem('myTrips', JSON.stringify(trips));

    setBookingConfirmed(true);
    setStep(4);
  };

  const containerStyle = {
    maxWidth: '900px',
    margin: '20px auto',
    padding: '20px',
    border: '1px solid #ddd',
    borderRadius: '10px',
    fontFamily: 'Arial'
  };

  const buttonStyle = {
    margin: '10px',
    padding: '10px 20px',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '16px'
  };

  const headingStyle = {
    color: '#333',
    marginBottom: '20px',
    textAlign: 'center'
  };

  const vehicleGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '20px',
    margin: '20px 0'
  };

  const vehicleCardStyle = {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '15px',
    textAlign: 'center',
    cursor: 'pointer'
  };

  const vehicleImageStyle = {
    width: '100%',
    height: '150px',
    objectFit: 'cover',
    borderRadius: '5px',
    marginBottom: '10px'
  };

  return (
    <div style={containerStyle}>
      {step === 1 && (
        <>
          <h2 style={headingStyle}>Select Vehicle Type</h2>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '15px' }}>
            {vehicleTypes.map((type) => (
              <button key={type} style={buttonStyle} onClick={() => handleVehicleTypeSelect(type)}>
                {type}
              </button>
            ))}
          </div>
        </>
      )}

      {step === 2 && selectedVehicleType && (
        <>
          <h2 style={headingStyle}>Select {selectedVehicleType}</h2>
          <div style={vehicleGridStyle}>
            {vehicles[selectedVehicleType].map((vehicle) => (
              <div key={vehicle.id} style={vehicleCardStyle} onClick={() => handleVehicleSelect(vehicle)}>
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  style={vehicleImageStyle}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://via.placeholder.com/250x150?text=Vehicle+Image';
                  }}
                />
                <h3>{vehicle.name}</h3>
                <p>{vehicle.specs}</p>
                <p><strong>₹{vehicle.price}/day</strong></p>
              </div>
            ))}
          </div>
          <button style={{ ...buttonStyle, backgroundColor: '#f44336' }} onClick={() => setStep(1)}>
            Back to Vehicle Types
          </button>
        </>
      )}

      {step === 3 && selectedVehicle && (
        <>
          <h2 style={headingStyle}>Confirm Booking</h2>
          <div style={{ textAlign: 'center', margin: '20px 0' }}>
            <img src={selectedVehicle.image} alt={selectedVehicle.name} style={{ ...vehicleImageStyle, height: '200px' }} />
            <h3>{selectedVehicle.name}</h3>
            <p>{selectedVehicle.specs}</p>
            <p><strong>₹{selectedVehicle.price}/day</strong></p>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '15px' }}>
            <button style={{ ...buttonStyle, backgroundColor: '#f44336' }} onClick={() => setStep(2)}>
              Change Vehicle
            </button>
            <button style={buttonStyle} onClick={handlePayment}>
              Confirm & Pay
            </button>
          </div>
        </>
      )}

      {step === 4 && bookingConfirmed && selectedVehicle && (
        <>
          <h2 style={{ ...headingStyle, color: '#2E8B57' }}>Booking Confirmed 🎉</h2>
          <div style={{ textAlign: 'center', margin: '20px 0' }}>
            <img src={selectedVehicle.image} alt={selectedVehicle.name} style={{ ...vehicleImageStyle, height: '200px' }} />
            <h3>{selectedVehicle.name}</h3>
            <p>Your {selectedVehicleType} has been booked successfully!</p>
            <p><strong>Amount Paid: ₹{selectedVehicle.price}</strong></p>
            <p>Thank you for choosing TravelisOn!</p>
          </div>
          <button style={buttonStyle} onClick={() => {
            setStep(1);
            setSelectedVehicle(null);
            setSelectedVehicleType(null);
            setBookingConfirmed(false);
          }}>
            Book Another Vehicle
          </button>
        </>
      )}
    </div>
  );
};

export default SinglePageBooking;
