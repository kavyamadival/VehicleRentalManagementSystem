import React, { useState, useEffect } from 'react';
import axios from 'axios';

const MechanicList = () => {
  const [mechanics, setMechanics] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All');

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

  const handleApprove = async (id) => {
    try {
      await axios.put(`http://localhost:5000/admin/mechanics/${id}`, { action: 'approve' });
      alert('Mechanic approved and email sent');
      fetchMechanics();
    } catch (err) {
      console.error(err);
    }
  };

  const handleReject = async (id) => {
    try {
      await axios.put(`http://localhost:5000/admin/mechanics/${id}`, { action: 'reject' });
      alert('Mechanic rejected and email sent');
      fetchMechanics();
    } catch (err) {
      console.error(err);
    }
  };

  const filteredMechanics = mechanics.filter(mechanic => {
    const matchesSearch =
      mechanic.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mechanic.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mechanic.email?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter = filter === 'All' || mechanic.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2>Mechanic List</h2>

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
          <tr style={{ backgroundColor: '#1565c0', color: 'white' }}>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Name</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Email</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Phone</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Status</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredMechanics.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: 'center', padding: '10px' }}>No mechanics found.</td>
            </tr>
          ) : (
            filteredMechanics.map(mechanic => (
              <tr key={mechanic._id}>
        <td>{mechanic.fullName || mechanic.name || 'N/A'}</td>

                <td style={{ padding: '10px', border: '1px solid #ddd' }}>{mechanic.email || 'N/A'}</td>
                <td style={{ padding: '10px', border: '1px solid #ddd' }}>{mechanic.phone || 'N/A'}</td>
                <td style={{ padding: '10px', border: '1px solid #ddd' }}>{mechanic.status || 'Pending'}</td>
                <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                  {mechanic.status === 'Pending' ? (
                    <>
                      <button
                        onClick={() => handleApprove(mechanic._id)}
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
                        onClick={() => handleReject(mechanic._id)}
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

export default MechanicList;
