import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DriverList = () => {
  const [drivers, setDrivers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All');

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

  const handleApprove = async (id) => {
    try {
      await axios.put(`http://localhost:5000/admin/drivers/${id}`, { action: 'approve' });
      alert('Driver approved and email sent');
      fetchDrivers();
    } catch (err) {
      console.error(err);
    }
  };

  const handleReject = async (id) => {
    try {
      await axios.put(`http://localhost:5000/admin/drivers/${id}`, { action: 'reject' });
      alert('Driver rejected and email sent');
      fetchDrivers();
    } catch (err) {
      console.error(err);
    }
  };

  const filteredDrivers = drivers.filter(driver => {
    const matchesSearch =
      driver.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      driver.email?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter = filter === 'All' || driver.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2>Driver List</h2>

      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Search by name or email"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: '8px', width: '300px', marginRight: '10px' }}
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{ padding: '8px' }}
        >
          <option value="All">All</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#6a1b9a', color: 'white' }}>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Name</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Email</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Phone</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Status</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredDrivers.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: 'center', padding: '10px' }}>No drivers found.</td>
            </tr>
          ) : (
            filteredDrivers.map(driver => (
              <tr key={driver._id}>
               <td style={{ padding: '10px', border: '1px solid #ddd' }}>{driver.fullName || driver.name || 'N/A'}</td>

                <td style={{ padding: '10px', border: '1px solid #ddd' }}>{driver.email || 'N/A'}</td>
                <td style={{ padding: '10px', border: '1px solid #ddd' }}>{driver.phone || 'N/A'}</td>
                <td style={{ padding: '10px', border: '1px solid #ddd' }}>{driver.status || 'Pending'}</td>
                <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                  {driver.status === 'Pending' ? (
                    <>
                      <button
                        onClick={() => handleApprove(driver._id)}
                        style={{
                          padding: '5px 10px',
                          backgroundColor: 'green',
                          color: 'white',
                          border: 'none',
                          marginRight: '10px',
                          borderRadius: '5px'
                        }}
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(driver._id)}
                        style={{
                          padding: '5px 10px',
                          backgroundColor: 'red',
                          color: 'white',
                          border: 'none',
                          borderRadius: '5px'
                        }}
                      >
                        Reject
                      </button>
                    </>
                  ) : (
                    <span style={{ fontWeight: 'bold', color: 'gray' }}>Processed</span>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DriverList;
