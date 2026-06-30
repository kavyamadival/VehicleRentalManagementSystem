import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DriverDetailsPage = () => {
  const [drivers, setDrivers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchDrivers = async () => {
    try {
      const response = await axios.get('http://localhost:5000/admin/drivers');
      setDrivers(response.data);
    } catch (error) {
      console.error('Error fetching drivers:', error);
    }
  };

  useEffect(() => {
    fetchDrivers();
  }, []);

  const filteredDrivers = drivers.filter(driver => {
    return (
      driver.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      driver.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      driver.phone?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  return (
    <div style={{ 
      padding: '20px', 
      fontFamily: 'Arial',
      maxWidth: '1200px',
      margin: '0 auto'
    }}>
      <h2 style={{ 
        color: '#333',
        marginBottom: '20px',
        borderBottom: '2px solid #6a1b9a',
        paddingBottom: '10px'
      }}>
        Driver Details
      </h2>

      <div style={{ 
        marginBottom: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <input
          type="text"
          placeholder="Search drivers..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ 
            padding: '10px',
            width: '300px',
            borderRadius: '4px',
            border: '1px solid #ddd'
          }}
        />
        <span style={{ color: '#666' }}>
          {filteredDrivers.length} drivers found
        </span>
      </div>

      <div style={{
        overflowX: 'auto',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        borderRadius: '8px'
      }}>
        <table style={{ 
          width: '100%', 
          borderCollapse: 'collapse',
          backgroundColor: 'white'
        }}>
          <thead>
            <tr style={{ 
              backgroundColor: '#6a1b9a', 
              color: 'white',
              textAlign: 'left'
            }}>
              <th style={{ padding: '12px 15px' }}>Name</th>
              <th style={{ padding: '12px 15px' }}>Email</th>
              <th style={{ padding: '12px 15px' }}>Phone</th>
              <th style={{ padding: '12px 15px' }}>License</th>
              <th style={{ padding: '12px 15px' }}>Experience</th>
            </tr>
          </thead>
          <tbody>
            {filteredDrivers.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ 
                  textAlign: 'center', 
                  padding: '20px',
                  color: '#666'
                }}>
                  No drivers found matching your search
                </td>
              </tr>
            ) : (
              filteredDrivers.map(driver => (
                <tr key={driver._id} style={{
                  borderBottom: '1px solid #eee',
                  transition: 'background 0.2s',
                  ':hover': {
                    backgroundColor: '#f9f9f9'
                  }
                }}>
                  <td style={{ padding: '12px 15px' }}>
                    {driver.fullName || 'N/A'}
                  </td>
                  <td style={{ padding: '12px 15px' }}>
                    {driver.email || 'N/A'}
                  </td>
                  <td style={{ padding: '12px 15px' }}>
                    {driver.phone || 'N/A'}
                  </td>
                  <td style={{ padding: '12px 15px' }}>
                    {driver.license ? '✅' : '❌'}
                  </td>
                  <td style={{ padding: '12px 15px' }}>
                    {driver.experience || '0'} years
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DriverDetailsPage;