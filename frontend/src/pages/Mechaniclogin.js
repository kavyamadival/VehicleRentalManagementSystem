import React, { useState } from 'react';
import axios from 'axios';

const MechanicLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
  
    try {
      const response = await axios.post('http://localhost:5000/login/mechanic', {
        email: email.trim(),      // ✅ Make sure to trim any space
        password: password.trim()
      });
  
      setSuccessMsg('Login successful!');
      setErrorMsg('');
      window.location.href = '/mechanic/dashboard';
    } catch (error) {
      console.error('Login error:', error);
      setErrorMsg(error.response?.data?.message || 'Login failed');
      setSuccessMsg('');
    }
  };
  

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#f5f5f5'
    }}>
      <form
        onSubmit={handleLogin}
        style={{
          backgroundColor: '#fff',
          padding: '30px',
          borderRadius: '10px',
          boxShadow: '0 0 10px rgba(0,0,0,0.1)',
          width: '350px'
        }}
      >
        <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#1565c0' }}>Mechanic Login</h2>

        <label style={{ display: 'block', marginBottom: '5px' }}>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{
            width: '100%',
            padding: '10px',
            marginBottom: '15px',
            border: '1px solid #ccc',
            borderRadius: '5px'
          }}
        />

        <label style={{ display: 'block', marginBottom: '5px' }}>Password:</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{
            width: '100%',
            padding: '10px',
            marginBottom: '20px',
            border: '1px solid #ccc',
            borderRadius: '5px'
          }}
        />

        {errorMsg && (
          <p style={{ color: 'red', marginBottom: '10px' }}>{errorMsg}</p>
        )}
        {successMsg && (
          <p style={{ color: 'green', marginBottom: '10px' }}>{successMsg}</p>
        )}

        <button
          type="submit"
          style={{
            width: '100%',
            padding: '10px',
            backgroundColor: '#1565c0',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default MechanicLogin;
