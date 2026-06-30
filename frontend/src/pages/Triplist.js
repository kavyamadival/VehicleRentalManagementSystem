import React, { useState, useEffect } from 'react';
import axios from 'axios';

const TripList = () => {
  const [trips, setTrips] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [selectedDriver, setSelectedDriver] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All');
  const [isLoading, setIsLoading] = useState(false);
  const [assigning, setAssigning] = useState({});

  useEffect(() => {
    fetchTrips();
    fetchDrivers();
  }, []);
  const fetchTrips = async () => {
    setIsLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/api/bookings');
      console.log('Trips fetched:', res.data);  // Check if data is returned properly
      setTrips(res.data);  // Make sure this updates the trips state
    } catch (err) {
      console.error('Failed to fetch trips:', err);
      setTrips([]);
    } finally {
      setIsLoading(false);
    }
  };
  
  
  const fetchDrivers = async () => {
    try {
      const res = await axios.get('http://localhost:5000/admin/drivers');
      setDrivers(res.data || []);
    } catch (err) {
      console.error('Failed to fetch drivers:', err);
      setDrivers([]); // Set to empty array on error
    }
  };

  const handleAssignDriver = async (bookingId) => {
    const driverId = selectedDriver[bookingId];
    if (!driverId) {
      alert('Please select a driver.');
      return;
    }
  
    try {
      setAssigning(prev => ({ ...prev, [bookingId]: true }));
  
      const res = await axios.put(
        `http://localhost:5000/admin/assign-driver/${bookingId}`,
        { driverId }
      );
  
      // Update the trips state with the new driver information
      setTrips(prev =>
        prev.map(trip =>
          trip._id === bookingId
            ? {
                ...trip,
                driverId,
                driverName: res.data.driverName || 'Assigned Driver',
              }
            : trip
        )
      );
  
      alert('Driver assigned successfully!');
    } catch (err) {
      console.error('Error assigning driver:', err);
      alert('Failed to assign driver');
    } finally {
      setAssigning(prev => ({ ...prev, [bookingId]: false }));
    }
  };
  

  // Safely filter trips
  const filteredTrips = (trips || []).filter(trip => {
    const matchesSearch =
      (trip.customer?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trip.customer?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trip.vehicleType?.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesFilter =
      filter === 'All' ||
      (filter === 'Assigned' && trip.driverId) ||
      (filter === 'Not Assigned' && !trip.driverId);

    return matchesSearch && matchesFilter;
  });

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Trip Bookings</h2>

      <div style={styles.filterContainer}>
        <input
          type="text"
          placeholder="Search by name, email or vehicle type"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.input}
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={styles.select}
        >
          <option value="All">All</option>
          <option value="Assigned">Assigned</option>
          <option value="Not Assigned">Not Assigned</option>
        </select>
      </div>

      {isLoading ? (
        <p>Loading trips...</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr style={styles.headerRow}>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Vehicle</th>
              <th style={styles.th}>Pickup Date</th>
              <th style={styles.th}>Driver</th>
              <th style={styles.th}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredTrips.length === 0 ? (
              <tr>
                <td colSpan="6" style={styles.noData}>No matching trips found.</td>
              </tr>
            ) : (
              filteredTrips.map(trip => (
                <tr key={trip._id}>
                  <td style={styles.td}>{trip.customer?.name || '-'}</td>
                  <td style={styles.td}>{trip.customer?.email || '-'}</td>
                  <td style={styles.td}>{trip.vehicleType || '-'}</td>
                  <td style={styles.td}>
                    {trip.pickupDate ? new Date(trip.pickupDate).toLocaleString() : '-'}
                  </td>
                  <td style={styles.td}>
                    {trip.driverId ? (
                      <span style={{ color: 'green' }}>{trip.driverName || 'Assigned'}</span>
                    ) : (
                      <span style={{ color: 'red' }}>Not Assigned</span>
                    )}
                  </td>
                  <td style={styles.td}>
                    {trip.driverId ? (
                      <span style={{ color: '#4CAF50' }}>✓ Assigned</span>
                    ) : (
                      <>
                        <select
                          value={selectedDriver[trip._id] || ''}
                          onChange={(e) =>
                            setSelectedDriver({ ...selectedDriver, [trip._id]: e.target.value })
                          }
                          style={styles.driverSelect}
                        >
                          <option value="">Select Driver</option>
                          {drivers.map(driver => (
                            <option key={driver._id} value={driver._id}>
                              {driver.fullName}
                            </option>
                          ))}
                        </select>
                        <button
                          onClick={() => handleAssignDriver(trip._id)}
                          disabled={assigning[trip._id]}
                          style={styles.assignButton}
                        >
                          {assigning[trip._id] ? 'Assigning...' : 'Assign'}
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

// ... (keep your existing styles object)

// ✅ Inline styles
const styles = {
  container: {
    padding: '30px',
    fontFamily: 'Segoe UI, sans-serif',
  },
  heading: {
    marginBottom: '20px',
    color: '#3f51b5',
  },
  filterContainer: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
    flexWrap: 'wrap',
  },
  input: {
    padding: '8px',
    width: '250px',
    borderRadius: '5px',
    border: '1px solid #ccc',
  },
  select: {
    padding: '8px',
    borderRadius: '5px',
    border: '1px solid #ccc',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  headerRow: {
    backgroundColor: '#3f51b5',
    color: 'white',
  },
  th: {
    padding: '10px',
    border: '1px solid #ddd',
    textAlign: 'left',
  },
  td: {
    padding: '10px',
    border: '1px solid #ddd',
  },
  noData: {
    textAlign: 'center',
    padding: '20px',
    color: '#999',
  },
  driverSelect: {
    padding: '6px',
    marginRight: '10px',
    borderRadius: '4px',
    border: '1px solid #aaa',
  },
  assignButton: {
    padding: '6px 12px',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
};

export default TripList;
