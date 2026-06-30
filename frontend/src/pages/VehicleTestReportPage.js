import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const VehicleTestReportPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fuelLevel: "Perfect",
    tireCondition: "Perfect",
    brakeSystem: "Perfect",
    overallCondition: "Good",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Vehicle test report submitted successfully!");
    navigate("/mechanic/dashboard");
  };

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      backgroundColor: '#f5f5f5',
      fontFamily: 'Arial, sans-serif'
    }}>
      {/* Left Sidebar */}
      <div style={{
        width: '250px',
        backgroundColor: 'rgb(146, 98, 169)',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
      }}>
       
        <button 
          onClick={() => navigate("/mechanic/details")}
          style={{
            padding: '10px',
            backgroundColor: '#white',
            color: 'black',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '16px',
            textAlign: 'left'
          }}
        >
          Enter Mechanic details
        </button>
        <button 
          onClick={() => navigate("/mechanic/vehicle-test-report")}
          style={{
            padding: '10px',
            backgroundColor: '#white',
            color: 'black',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '16px',
            textAlign: 'left'
          }}
        >
          Vehicle Test Report
        </button>
        <button 
          onClick={() => navigate("/mechanic/apply-leave")}
          style={{
            padding: '10px',
            backgroundColor: '#white',
            color: 'black',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '16px',
            textAlign: 'left'
          }}
        >
          Apply for Leave
        </button>
        <button 
          onClick={() => navigate("/mechanic/logout")}
          style={{
            padding: '10px',
            backgroundColor: '#white',
            color: 'black',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '16px',
            textAlign: 'left',
            marginTop: 'auto'
          }}
        >
          Logout
        </button>
      </div>

      {/* Right Content Area */}
      <div style={{
        flex: 1,
        padding: '30px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <div style={{
          backgroundColor: 'white',
          padding: '30px',
          borderRadius: '10px',
          boxShadow: '0 0 15px rgba(0, 0, 0, 0.1)',
          width: '100%',
          maxWidth: '600px'
        }}>
          <h2 style={{
            color: '#2c3e50',
            marginBottom: '25px',
            textAlign: 'center'
          }}>
            Vehicle Test Report
          </h2>
          <form onSubmit={handleSubmit} style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px'
          }}>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '8px'
            }}>
              <label style={{
                fontSize: '16px',
                color: '#34495e',
                fontWeight: '600'
              }}>
                Fuel Level:
              </label>
              <select 
                name="fuelLevel" 
                onChange={handleChange}
                style={{
                  padding: '12px',
                  borderRadius: '5px',
                  border: '1px solid #ddd',
                  fontSize: '16px',
                  backgroundColor: '#f9f9f9'
                }}
              >
                <option>Perfect</option>
                <option>Repair</option>
              </select>
            </div>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '8px'
            }}>
              <label style={{
                fontSize: '16px',
                color: '#34495e',
                fontWeight: '600'
              }}>
                Tire Condition:
              </label>
              <select 
                name="tireCondition" 
                onChange={handleChange}
                style={{
                  padding: '12px',
                  borderRadius: '5px',
                  border: '1px solid #ddd',
                  fontSize: '16px',
                  backgroundColor: '#f9f9f9'
                }}
              >
                <option>Perfect</option>
                <option>Repair</option>
              </select>
            </div>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '8px'
            }}>
              <label style={{
                fontSize: '16px',
                color: '#34495e',
                fontWeight: '600'
              }}>
                Brake System:
              </label>
              <select 
                name="brakeSystem" 
                onChange={handleChange}
                style={{
                  padding: '12px',
                  borderRadius: '5px',
                  border: '1px solid #ddd',
                  fontSize: '16px',
                  backgroundColor: '#f9f9f9'
                }}
              >
                <option>Perfect</option>
                <option>Repair</option>
              </select>
            </div>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '8px'
            }}>
              <label style={{
                fontSize: '16px',
                color: '#34495e',
                fontWeight: '600'
              }}>
                Overall Condition:
              </label>
              <select 
                name="overallCondition" 
                onChange={handleChange}
                style={{
                  padding: '12px',
                  borderRadius: '5px',
                  border: '1px solid #ddd',
                  fontSize: '16px',
                  backgroundColor: '#f9f9f9'
                }}
              >
                <option>Good</option>
                <option>Poor</option>
              </select>
            </div>

            <button 
              type="submit"
              style={{
                padding: '12px',
                backgroundColor: '#white',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: '600',
                marginTop: '10px',
                transition: 'background-color 0.3s'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = '#27ae60'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#2ecc71'}
            >
              Done
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default VehicleTestReportPage;