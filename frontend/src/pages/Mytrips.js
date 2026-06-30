import React, { useEffect, useState } from 'react';
import Sidebar from './Sidebar'; // ✅ Update path if necessary


const MyTrips = () => {
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    const storedTrips = JSON.parse(localStorage.getItem('myTrips')) || [];
    setTrips(storedTrips);
  }, []);

  const cancelTrip = (index) => {
    const updatedTrips = [...trips];
    updatedTrips.splice(index, 1);
    setTrips(updatedTrips);
    localStorage.setItem('myTrips', JSON.stringify(updatedTrips));
  };

  const styles = {
    layout: {
        display: 'flex',
        minHeight: '100vh',
        backgroundColor: '#f4f6f8',
      },
      
      content: {
        flex: 1,
        padding: '40px',
        marginLeft: '250px', // Same as sidebar width
      },
    heading: {
      textAlign: 'center',
      marginBottom: '30px',
      color: '#2c3e50',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '20px',
    },
    card: {
      backgroundColor: '#fff',
      borderRadius: '10px',
      boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
      overflow: 'hidden',
      transition: 'transform 0.2s ease-in-out',
    },
    cardHover: {
      transform: 'scale(1.02)',
    },
    image: {
      width: '100%',
      height: '180px',
      objectFit: 'cover',
    },
    cardBody: {
      padding: '20px',
      textAlign: 'center',
    },
    title: {
      fontSize: '1.4rem',
      margin: '10px 0',
      color: '#34495e',
    },
    text: {
      color: '#555',
      margin: '5px 0',
    },
    date: {
      fontSize: '0.85rem',
      color: '#888',
      marginTop: '10px',
    },
    button: {
      marginTop: '15px',
      backgroundColor: '#e74c3c',
      color: 'white',
      border: 'none',
      padding: '10px 20px',
      borderRadius: '5px',
      cursor: 'pointer',
      transition: 'background-color 0.3s ease',
    },
    noTrips: {
      textAlign: 'center',
      color: '#999',
      fontSize: '1.2rem',
      marginTop: '50px',
    },
  };

  return (
    <div style={styles.layout}>
      <Sidebar />
      <div style={styles.content}>
        <h2 style={styles.heading}>My Trips</h2>
        {trips.length === 0 ? (
          <p style={styles.noTrips}>No trips booked yet.</p>
        ) : (
          <div style={styles.grid}>
            {trips.map((trip, index) => (
              <div key={index} style={styles.card}>
                <img src={trip.vehicle.image} alt={trip.vehicle.name} style={styles.image} />
                <div style={styles.cardBody}>
                  <h3 style={styles.title}>{trip.vehicle.name}</h3>
                  <p style={styles.text}>Type: {trip.type}</p>
                  <p style={styles.text}>Specs: {trip.vehicle.specs}</p>
                  <p style={styles.text}>Price: ₹{trip.vehicle.price}/day</p>
                  <p style={styles.date}>
                    <em>Booked on: {new Date(trip.date).toLocaleString()}</em>
                  </p>
                  <button
                    onClick={() => cancelTrip(index)}
                    style={styles.button}
                  >
                    Cancel Trip
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyTrips;
