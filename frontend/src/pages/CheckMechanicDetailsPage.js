import React, { useState, useEffect } from 'react';
import axios from 'axios';

const MechanicDetailsPage = () => {
  const [mechanics, setMechanics] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchMechanics = async () => {
    try {
      const response = await axios.get('http://localhost:5000/admin/mechanics');
      setMechanics(response.data);
    } catch (error) {
      console.error('Error fetching mechanics:', error);
    }
  };

  useEffect(() => {
    fetchMechanics();
  }, []);

  const filteredMechanics = mechanics.filter(mechanic => {
    return (
      mechanic.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mechanic.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mechanic.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mechanic.phone?.toLowerCase().includes(searchTerm.toLowerCase())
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
        borderBottom: '2px solid #1565c0',
        paddingBottom: '10px'
      }}>
        Mechanic Details
      </h2>

      <div style={{ 
        marginBottom: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <input
          type="text"
          placeholder="Search mechanics..."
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
          {filteredMechanics.length} mechanics found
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
              <th style={{ padding: '12px 15px' }}>Expertise</th>
              <th style={{ padding: '12px 15px' }}>Experience</th>
            </tr>
          </thead>
          <tbody>
            {filteredMechanics.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ 
                  textAlign: 'center', 
                  padding: '20px',
                  color: '#666'
                }}>
                  No mechanics found matching your search
                </td>
              </tr>
            ) : (
              filteredMechanics.map(mechanic => (
                <tr key={mechanic._id} style={{
                  borderBottom: '1px solid #eee',
                  ':hover': {
                    backgroundColor: '#f9f9f9'
                  }
                }}>
                  <td style={{ padding: '12px 15px' }}>
                    {mechanic.fullName || mechanic.name || 'N/A'}
                  </td>
                  <td style={{ padding: '12px 15px' }}>
                    {mechanic.email || 'N/A'}
                  </td>
                  <td style={{ padding: '12px 15px' }}>
                    {mechanic.phone || 'N/A'}
                  </td>
                  <td style={{ padding: '12px 15px' }}>
                    {mechanic.expertise || 'Not specified'}
                  </td>
                  <td style={{ padding: '12px 15px' }}>
                    {mechanic.experience ? `${mechanic.experience} years` : 'N/A'}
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

export default MechanicDetailsPage;