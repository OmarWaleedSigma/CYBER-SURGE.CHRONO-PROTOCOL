import React, { useState } from 'react';

export default function LoginPage({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Super secret admin credentials known only to you!
  const SECRET_ADMIN_USER = 'OmarAdmin';
  const SECRET_ADMIN_PASS = 'CyberOmar2088!';

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const cleanUser = username.trim();
    const cleanPass = password.trim();

    if (!cleanUser) {
      setErrorMsg('Please enter a username to initialize your terminal session.');
      return;
    }

    // Check if entered credentials match the SECRET ADMIN account
    if (cleanUser === SECRET_ADMIN_USER && cleanPass === SECRET_ADMIN_PASS) {
      setSuccessMsg('⚡ ACCESS GRANTED: ROOT ADMIN OVERRIDE INITIALIZED');
      setTimeout(() => {
        onLoginSuccess({
          username: cleanUser,
          isAdmin: true
        });
      }, 750);
      return;
    }

    // Otherwise, any other username logs in as a STANDARD player account!
    setSuccessMsg(`WELCOME PILOT ${cleanUser.toUpperCase()}. PROTOCOL INITIALIZED.`);
    setTimeout(() => {
      onLoginSuccess({
        username: cleanUser,
        isAdmin: false
      });
    }, 600);
  };

  return (
    <div className="login-screen-wrap">
      <div className="login-card">
        <div className="login-brand">CYBER-SURGE</div>
        <div className="login-subbrand">NEURAL AUTHENTICATION TERMINAL</div>
        <div className="login-tagline">
          Enter pilot username to deploy combat chassis. Restricted root credentials unlock the Developer Command Suite.
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="login-field">
            <label className="login-label">PILOT USERNAME</label>
            <input
              type="text"
              className="login-input"
              placeholder="e.g. Maverick, Omar, CyberGhost..."
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoFocus
              required
            />
          </div>

          <div className="login-field">
            <label className="login-label">SECURITY PASSCODE (OPTIONAL FOR PILOTS)</label>
            <input
              type="password"
              className="login-input"
              placeholder="Enter passcode..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {errorMsg && <div className="login-alert error">{errorMsg}</div>}
          {successMsg && <div className="login-alert success">{successMsg}</div>}

          <button type="submit" className="btn-cyber login-submit-btn">
            ENTER CHRONO PROTOCOL ➔
          </button>
        </form>

        <div className="login-footer-info">
          <span>● SYSTEM ONLINE</span>
          <span>ENCRYPTION: 4096-BIT QUANTUM</span>
          <span>SESSION: PERSISTENT IN-MEMORY</span>
        </div>
      </div>
    </div>
  );
}
