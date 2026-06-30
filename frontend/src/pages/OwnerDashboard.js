import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/user-module.css';

const OwnerDashboard = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  const vehicleOptions = {
    "4 wheeler": ["Innova", "Ritz", "Omni", "Jeep"],
    "tempo traveller": ["9 Seater", "12 Seater", "24 Seater", "26 Seater"],
  };

  const handleSearch = () => {
    const lowerCaseQuery = searchQuery.toLowerCase();
    if (vehicleOptions[lowerCaseQuery]) {
      setSearchResults(vehicleOptions[lowerCaseQuery]);
    } else {
      setSearchResults(["No results found"]);
    }
  };

  const handleDone = () => {
    setSearchQuery("");
    setSearchResults([]);
  };

  return (
    <div className="user-module-container">
      {/* Left Sidebar */}
      <div className="user-sidebar">
        
        <button onClick={() => navigate("/owner/check-user-details")}>Check User Details</button>
        <button onClick={() => navigate("/owner/check-driver-details")}>Check Driver Details</button>
        <button onClick={() => navigate("/owner/check-mechanic-details")}>Check Mechanic Details</button>
        <button onClick={() => navigate("/owner/provide-salary")}>Provide Salary</button>
        <button onClick={() => navigate("/")}>Back to Home</button>
      </div>

      {/* Right Content Area */}
      <div className="user-content-area">
        <div className="container">
          <h2>Welcome Back!! To Owner Dashboard</h2>

          {/* Search Bar */}
          <div className="search-container">
            <input
              type="text"
              placeholder="Search..."
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="search-button" onClick={handleSearch}>🔍</button>
          </div>

          {/* Display Search Results */}
          {searchResults.length > 0 && (
            <div className="search-results">
              <ul>
                {searchResults.map((vehicle, index) => (
                  <li key={index}>{vehicle}</li>
                ))}
              </ul>
              <button onClick={handleDone}>Done</button>
            </div>
          )}

          <div className="button-container">
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default OwnerDashboard;