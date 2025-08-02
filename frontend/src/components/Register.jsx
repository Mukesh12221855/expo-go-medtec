// import React, { useState } from 'react';
// import './AuthModal.css'; // ✅ Add this line
// import loginBg from '../animations/login-bg.json';
// import bgBg from '../animations/bg-bg.json';

// function Register({onClose, onRegister, openLogin}) {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState(''); // ✅ New
//   const [role, setRole] = useState('user');
//   const [email, setEmail] = useState('');

//   const handleBackgroundClick = (e) => {
//     if (e.target.id === 'registerOverlay') {
//       onClose();
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (password !== confirmPassword) {
//       alert("❌ Passwords do not match!");
//       return;
//     }

//     try {
//       const response = await fetch('http://localhost:5000/api/auth/register', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ username, email, password, role }),
//       });

//       const data = await response.json();

//       if (response.ok) {
//         alert('✅ Registration successful! Please log in now.');
//         onClose();
//         openLogin();
//       } else {
//         alert('❌ Error: ' + data.message);
//       }
//     } catch (error) {
//       console.error('Error:', error);
//       alert('❌ Network error!');
//     }
//   };

//   return (
//     <div
//       id="registerOverlay"
//       onClick={handleBackgroundClick}
//       style={{
//         position: 'fixed',
//         top: 0,
//         left: 0,
//         width: '100vw',
//         height: '100vh',
//         backgroundColor: 'rgba(0,0,0,0.5)',
//         display: 'flex',
//         justifyContent: 'center',
//         alignItems: 'center',
//         zIndex: 1000,
//       }}
//     >
//       <div
//         onClick={(e) => e.stopPropagation()}
//         className="auth-card" // ✅ use glow + glass style
//       >
//         <button
//           onClick={onClose}
//           style={{
//             position: 'absolute',
//             top: '10px',
//             right: '10px',
//             fontSize: '20px',
//             background: 'none',
//             border: 'none',
//             color: '#fff',
//             cursor: 'url(/cursor.cur), default',
//           }}
//         >
          
//         </button>

//         <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#fff' }}>Register</h2>

//         <form onSubmit={handleSubmit}>
//           <div className="input-container">
//             <input
//               type="text"
//               value={username}
//               onChange={(e) => setUsername(e.target.value)}
//               placeholder=" "
//               required
//             />
//             <label>Username</label>
//           </div>

//           <div className="input-container">
//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder=" "
//               required
//             />
//             <label>Email</label>
//           </div>

//           <div className="input-container">
//             <input
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               placeholder=" "
//               required
//             />
//             <label>Password</label>
//           </div>

//           <div className="input-container">
//             <input
//               type="password"
//               value={confirmPassword}
//               onChange={(e) => setConfirmPassword(e.target.value)}
//               placeholder=" "
//               required
//             />
//             <label>Confirm Password</label>
//           </div>

//           <select
//             value={role}
//             onChange={(e) => setRole(e.target.value)}
//             className="input-container"
//             style={{
//               width: '100%',
//               marginBottom: '20px',
//               padding: '12px',
//               borderRadius: '8px',
//               backgroundColor: '#fff',
//             }}
//           >
//             <option value="user">User</option>
//             <option value="admin">Admin</option>
//           </select>

//           <button type="submit" className="button-glow">Register</button>

//           <div style={{ textAlign: 'center', margin: '12px 0' }}>
//             <button
//               type="button"
//               onClick={() => alert('🔧 Google OAuth not yet implemented')}
//               style={{
//                 width: '100%',
//                 backgroundColor: '#db4437',
//                 color: '#fff',
//                 padding: '10px',
//                 border: 'none',
//                 borderRadius: '6px',
//                 fontWeight: 'bold',
//                 cursor: 'pointer',
//               }}
//             >
//               Connect with Google
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default Register;


import React, { useState } from 'react';
import './AuthModal.css';
import Lottie from 'lottie-react'; // ✅ Import Lottie
import loginBg from '../animations/login-bg.json';
import bgBg from '../animations/bg-bg.json';

function Register({ onClose, onRegister, openLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('user');
  const [email, setEmail] = useState('');

  const handleBackgroundClick = (e) => {
    if (e.target.id === 'registerOverlay') {
      onClose();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("❌ Passwords do not match!");
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password, role }),
      });

      const data = await response.json();

      if (response.ok) {
        alert('✅ Registration successful! Please log in now.');
        onClose();
        openLogin();
      } else {
        alert('❌ Error: ' + data.message);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('❌ Network error!');
    }
  };

  return (
    <div
      id="registerOverlay"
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
      {/* 🔴 Background Animation */}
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
        onClick={(e) => e.stopPropagation()}
        className="auth-card"
        style={{ position: 'relative', overflow: 'hidden' }}
      >
        {/* 🔵 Form Background Animation */}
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

        <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#333' }}>
          Register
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
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder=" "
              required
            />
            <label>Email</label>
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

          <div className="input-container">
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder=" "
              required
            />
            <label>Confirm Password</label>
          </div>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="input-container"
            style={{
              width: '100%',
              marginBottom: '20px',
              padding: '12px',
              borderRadius: '8px',
              backgroundColor: '#fff',
            }}
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          <button type="submit" className="button-glow">Register</button>

          <div style={{ textAlign: 'center', margin: '12px 0' }}>
            <button
              type="button"
              onClick={() => alert('🔧 Google OAuth not yet implemented')}
              style={{
                width: '100%',
                backgroundColor: '#db4437',
                color: '#fff',
                padding: '10px',
                border: 'none',
                borderRadius: '6px',
                fontWeight: 'bold',
                cursor: 'pointer',
              }}
            >
              Connect with Google
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Register;
