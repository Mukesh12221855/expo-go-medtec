import React, { useState } from 'react';
import './AuthModal.css'; // ✅ For glassmorphism and animation

// ✅ Lottie Imports
import Lottie from 'lottie-react';
import loginBg from '../animations/login-bg.json';
import bgBg from '../animations/bg-bg.json';

function Login({ onClose, onLogin, openRegister }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleBackgroundClick = (e) => {
    if (e.target.id === 'loginOverlay') {
      onClose();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        alert('✅ Login successful!');
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        onClose();
        onLogin();

        if (data.user.role === 'admin') {
          window.open('/admin', '_blank');
        } else {
          onLogin();
          onClose();
        }
      } else {
        alert('❌ Error: ' + data.message);
      }

      if (data.message === 'User not found') {
        onClose();
        openRegister();
      }
    } catch (error) {
      console.error('Error:', error);
      alert('❌ Network error!');
    }
  };

  return (
    <div
      id="loginOverlay"
      onClick={handleBackgroundClick}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: 'rgba(255,255,255,0.9)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
        overflow: 'hidden',
      }}
    >
      <div
  onClick={onClose}
  style={{
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    zIndex: -1,
  }}
>
      {/* 🔴 PAGE BACKGROUND ANIMATION */}
      <Lottie
        animationData={bgBg}
        loop
        autoplay
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: -1,
          opacity: 0.3,
        }}
      />
      </div>

      <div
        className="auth-card"
        onClick={(e) => e.stopPropagation()}
        style={{ position: 'relative', overflow: 'hidden' }}
      >
        {/* 🔵 LOGIN BOX BACKGROUND ANIMATION */}
        <Lottie
          animationData={loginBg}
          loop
          autoplay
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: -1,
            opacity: 0.2,
          }}
        />

        {/* 🔐 Login Form */}
        <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#333' }}>
          Login
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="input-container">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder=" "
              required
            />
            <label>Username</label>
          </div>

          <div className="input-container">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder=" "
              required
            />
            <label>Password</label>
          </div>

          <button type="submit" className="button-glow">Login</button>

          <p className="switch-link">
            Don't have an account?{' '}
            <span
              onClick={() => {
                onClose();
                openRegister();
              }}
            >
              Register
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
