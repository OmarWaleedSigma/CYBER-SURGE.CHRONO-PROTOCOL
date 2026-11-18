import React, { useState } from 'react';
import { registerAccount, authenticateAccount } from '../utils/accountManager.js';

export default function AccountModal({
  isOpen,
  onClose,
  currentUser,
  isAdmin,
  onSwitchToAccount
}) {
  const [mode, setMode] = useState('LOGIN'); // 'LOGIN' | 'SIGNUP'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const cleanUser = username.trim();
    const cleanPass = password.trim();

    if (!cleanUser) {
      setErrorMsg('ENTER A VALID PILOT USERNAME');
      return;
    }

    if (mode === 'SIGNUP') {
      const res = registerAccount(cleanUser, cleanPass);
      if (!res.success) {
        setErrorMsg(res.message);
        return;
      }
      setSuccessMsg(`ACCOUNT CREATED: PILOT ${cleanUser.toUpperCase()} REGISTERED!`);
      setTimeout(() => {
        onSwitchToAccount(res.account);
        onClose();
      }, 700);
    } else {
      // LOGIN
      const res = authenticateAccount(cleanUser, cleanPass);
      if (!res.success) {
        setErrorMsg(res.message);
        return;
      }
      setSuccessMsg(`AUTHENTICATED: WELCOME BACK PILOT ${res.account.username.toUpperCase()}!`);
      setTimeout(() => {
        onSwitchToAccount(res.account);
        onClose();
      }, 600);
    }
  };

  return (
    <div className="admin-overlay" onClick={onClose}>
      <div className="account-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="admin-header">
          <div className="admin-title">
            {mode === 'LOGIN' ? '👤 PILOT AUTHENTICATION' : '📝 ENLIST NEW PILOT'}
          </div>
          <button className="admin-close-btn" onClick={onClose}>✕</button>
        </div>

        {/* Tab Switcher */}
        <div className="account-tabs">
          <button
            type="button"
            className={`account-tab-btn ${mode === 'LOGIN' ? 'active' : ''}`}
            onClick={() => {
              setMode('LOGIN');
              setErrorMsg('');
              setSuccessMsg('');
            }}
          >
            LOGIN EXISTING
          </button>
          <button
            type="button"
            className={`account-tab-btn ${mode === 'SIGNUP' ? 'active' : ''}`}
            onClick={() => {
              setMode('SIGNUP');
              setErrorMsg('');
              setSuccessMsg('');
            }}
          >
            SIGN UP NEW
          </button>
        </div>

        <div style={{ color: '#94a3b8', fontSize: 11.5, margin: '10px 0 14px', lineHeight: 1.4 }}>
          {mode === 'LOGIN'
            ? 'Sign in to restore your saved Vault (Coins, Gems, Unlocked Ships) and account campaign.'
            : 'Register a permanent Pilot profile to retain and restore all earned resources across sessions.'}
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 12 }}>
            <label className="login-label">PILOT USERNAME</label>
            <input
              type="text"
              className="admin-input"
              placeholder="e.g. Maverick, Omar, Phoenix..."
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoFocus
              required
            />
          </div>

          <div style={{ marginBottom: 16 }}>
            <label className="login-label">SECURITY PASSCODE</label>
            <input
              type="password"
              className="admin-input"
              placeholder="Enter passcode (optional for guests)..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {errorMsg && <div className="admin-msg error">{errorMsg}</div>}
          {successMsg && <div className="admin-msg success">{successMsg}</div>}

          <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
            <button type="submit" className="btn-cyber admin-btn-action">
              {mode === 'LOGIN' ? 'LOGIN & RESTORE' : 'CREATE ACCOUNT'}
            </button>
            <button type="button" className="btn-cyber admin-btn-secondary" onClick={onClose}>
              CANCEL
            </button>
          </div>
        </form>

        <div style={{ marginTop: 14, fontSize: 10, color: '#64748b', textAlign: 'center' }}>
          CURRENT USER: <strong style={{ color: '#00ffaa' }}>{currentUser || 'PILOT (GUEST)'}</strong> {isAdmin && '(ADMIN)'}
        </div>
      </div>
    </div>
  );
}
