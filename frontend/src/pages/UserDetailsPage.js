import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar'; // Adjust the path if it's in a different folder

const VehicleRental = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    vehicleType: 'car',
    pickupLocation: '',
    pickupDate: '',
    driverNeeded: false
  });

  const [status, setStatus] = useState({ message: '', type: '' });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone ||
        !formData.pickupLocation || !formData.pickupDate) {
      setStatus({ type: 'error', message: 'All required fields must be filled' });
      return;
    }

    try {
      const bookingData = {
        customer: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone.replace(/\D/g, '')
        },
        vehicleType: formData.vehicleType,
        pickupLocation: formData.pickupLocation,
        pickupDate: new Date(formData.pickupDate),
        durationHours: 24,
        driverNeeded: formData.driverNeeded
      };

      const res = await axios.post('/api/bookings', bookingData, {
        headers: { 'Content-Type': 'application/json' }
      });

      setStatus({
        type: 'success',
        message: `Booking confirmed! Reference: ${res.data.booking.bookingReference}`
      });

      // Redirect after 2 seconds
      setTimeout(() => {
        navigate('/vs'); // Make sure /vs route is defined in your router
      }, 2000);

    } catch (err) {
      let errorMessage = 'Booking failed. Please try again.';
      if (err.response?.data?.errors) {
        errorMessage = err.response.data.errors.join(', ');
      } else if (err.response?.data?.message) {
        errorMessage = err.response.data.message;
      }
      setStatus({ type: 'error', message: errorMessage });
      console.error('Booking error:', err.response?.data || err.message);
    }
  };

  return (
    
    <div style={styles.wrapper}>
    <Sidebar />
      <h2 style={styles.title}>Vehicle Rental Form</h2>

      {status.message && (
        <div style={status.type === 'success' ? styles.success : styles.error}>
          {status.message}
        </div>
      )}

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.row}>
          <input type="text" name="name" placeholder="Full Name" required value={formData.name} onChange={handleChange} style={styles.input} />
          <input type="email" name="email" placeholder="Email" required value={formData.email} onChange={handleChange} style={styles.input} />
        </div>

        <div style={styles.row}>
          <input type="tel" name="phone" placeholder="Phone Number" required value={formData.phone} onChange={handleChange} style={styles.input} />
          <input type="text" name="pickupLocation" placeholder="Pickup Location" required value={formData.pickupLocation} onChange={handleChange} style={styles.input} />
        </div>

        <div style={styles.row}>
          <select name="vehicleType" value={formData.vehicleType} onChange={handleChange} style={styles.select}>
            <option value="car">Car</option>
            <option value="tempo">Tempo</option>
          </select>
        </div>

        <div style={styles.row}>
          <label style={styles.label}>Pickup Date & Time</label>
          <input type="datetime-local" name="pickupDate" required value={formData.pickupDate} onChange={handleChange} style={styles.input} />
        </div>

        <div style={styles.checkboxRow}>
          <input type="checkbox" name="driverNeeded" checked={formData.driverNeeded} onChange={handleChange} />
          <label style={styles.checkboxLabel}>Need a driver?</label>
        </div>

        <button type="submit" style={styles.button}>Book Now</button>
      </form>
    </div>
  );
};

const styles = {
  wrapper: {
    maxWidth: '600px',
    margin: '0 auto',
    padding: '30px',
    background: '#fff',
    borderRadius: '10px',
    boxShadow: '0 0 15px rgba(0,0,0,0.1)',
    fontFamily: 'Arial, sans-serif'
  },
  title: {
    textAlign: 'center',
    marginBottom: '20px',
    color: '#333'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  row: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap'
  },
  input: {
    flex: 1,
    padding: '12px',
    fontSize: '15px',
    border: '1px solid #ccc',
    borderRadius: '5px'
  },
  select: {
    flex: 1,
    padding: '12px',
    fontSize: '15px',
    border: '1px solid #ccc',
    borderRadius: '5px',
    backgroundColor: '#fff'
  },
  label: {
    fontWeight: '600',
    marginBottom: '5px'
  },
  checkboxRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  checkboxLabel: {
    fontSize: '15px',
    color: '#444'
  },
  button: {
    padding: '14px',
    backgroundColor: '#4CAF50',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    fontWeight: 'bold',
    fontSize: '16px',
    cursor: 'pointer',
    marginTop: '10px'
  },
  success: {
    backgroundColor: '#e6ffed',
    color: '#2b7a2b',
    padding: '12px',
    borderRadius: '6px',
    textAlign: 'center',
    marginBottom: '15px'
  },
  error: {
    backgroundColor: '#ffe6e6',
    color: '#b30000',
    padding: '12px',
    borderRadius: '6px',
    textAlign: 'center',
    marginBottom: '15px'
  }
};

export default VehicleRental;
