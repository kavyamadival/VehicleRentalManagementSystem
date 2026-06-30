import React, { useState, useEffect } from 'react';
import axios from 'axios';

const TripDetailsPage = () => {
  const [trips, setTrips] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    setIsLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/api/bookings');
      setTrips(res.data || []);
    } catch (err) {
      console.error('Failed to fetch trips:', err);
      setTrips([]);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredTrips = trips.filter(trip => {
    return (
      trip.customer?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trip.customer?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trip.vehicleType?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (trip.driverName && trip.driverName.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  });

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Trip Details</h2>

      <div style={styles.searchContainer}>
        <input
          type="text"
          placeholder="Search trips by customer, vehicle or driver"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.searchInput}
        />
        <span style={styles.counter}>
          Showing {filteredTrips.length} of {trips.length} trips
        </span>
      </div>

      {isLoading ? (
        <div style={styles.loading}>Loading trip data...</div>
      ) : (
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr style={styles.headerRow}>
                <th style={styles.th}>Customer</th>
                <th style={styles.th}>Contact</th>
                <th style={styles.th}>Vehicle</th>
                <th style={styles.th}>Pickup Date</th>
                <th style={styles.th}>Pickup Location</th>
                <th style={styles.th}>Driver</th>
              </tr>
            </thead>
            <tbody>
              {filteredTrips.length === 0 ? (
                <tr>
                  <td colSpan="6" style={styles.noData}>
                    No trips found matching your search
                  </td>
                </tr>
              ) : (
                filteredTrips.map(trip => (
                  <tr key={trip._id} style={styles.dataRow}>
                    <td style={styles.td}>
                      <div style={styles.customerCell}>
                        <strong>{trip.customer?.name || 'N/A'}</strong>
                        <small>{trip.customer?.email || ''}</small>
                      </div>
                    </td>
                    <td style={styles.td}>{trip.customer?.phone || 'N/A'}</td>
                    <td style={styles.td}>{trip.vehicleType || 'N/A'}</td>
                    <td style={styles.td}>
                      {trip.pickupDate ? new Date(trip.pickupDate).toLocaleString() : 'N/A'}
                    </td>
                    <td style={styles.td}>{trip.pickupLocation || 'N/A'}</td>
                    <td style={styles.td}>
                      {trip.driverName ? (
                        <span style={styles.assignedDriver}>
                          {trip.driverName}
                        </span>
                      ) : (
                        <span style={styles.unassigned}>Not assigned</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '24px',
    fontFamily: 'Segoe UI, sans-serif',
    maxWidth: '1400px',
    margin: '0 auto',
  },
  heading: {
    color: '#3f51b5',
    marginBottom: '24px',
    fontSize: '24px',
    fontWeight: '600',
  },
  searchContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '24px',
  },
  searchInput: {
    padding: '10px 16px',
    width: '400px',
    borderRadius: '6px',
    border: '1px solid #ddd',
    fontSize: '14px',
  },
  counter: {
    color: '#666',
    fontSize: '14px',
  },
  tableContainer: {
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: 'white',
  },
  headerRow: {
    backgroundColor: '#6a1b9a',
    color: 'white',
  },
  th: {
    padding: '14px 16px',
    textAlign: 'left',
    fontWeight: '500',
    fontSize: '14px',
  },
  dataRow: {
    borderBottom: '1px solid #eee',
    transition: 'background 0.2s',
    ':hover': {
      backgroundColor: '#f9f9f9',
    },
  },
  td: {
    padding: '14px 16px',
    fontSize: '14px',
  },
  customerCell: {
    display: 'flex',
    flexDirection: 'column',
    small: {
      color: '#666',
      fontSize: '12px',
      marginTop: '4px',
    },
  },
  assignedDriver: {
    color: '#4CAF50',
    fontWeight: '500',
  },
  unassigned: {
    color: '#f44336',
    fontStyle: 'italic',
  },
  noData: {
    textAlign: 'center',
    padding: '24px',
    color: '#666',
    fontSize: '14px',
  },
  loading: {
    textAlign: 'center',
    padding: '24px',
    color: '#666',
  },
};

export default TripDetailsPage;