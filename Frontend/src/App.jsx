
import { useState } from 'react';
import './App.css';
import Auth from './Auth';

import Profile from './Profile';

function HomePage({ user, onLogout, onUpdate }) {
  const [secret, setSecret] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setSecret("");
  };

  const handleBack = () => setShowProfile(false);

  return (
    <div className="guardian-bg">
      <div className="angel-glow" />
      {/* Profile Icon - fixed top right */}
      <div
        className="profile-icon-fixed"
        title="View Profile"
        onClick={() => setShowProfile(true)}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#23243a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-2.5 3.5-4 8-4s8 1.5 8 4"/></svg>
      </div>
      <main className="guardian-container">
        <div className="angel-icon" aria-label="Guardian Angel" />
        <h1 className="mystic-title">Your Guardian Awaits</h1>
        <p className="mystic-desc">
          Whisper your secrets. I am the unseen watcher, your silent protector. All you confide is safe within the veil.
        </p>
        <form className="secret-form" onSubmit={handleSubmit}>
          <input
            className="secret-input"
            type="text"
            placeholder="Entrust your secret..."
            value={secret}
            onChange={e => setSecret(e.target.value)}
            maxLength={200}
            required
            autoComplete="off"
          />
          <button className="glow-btn" type="submit">Seal Secret</button>
        </form>
        {submitted && (
          <div className="secret-confirm">Your secret is now guarded in the ether.</div>
        )}
      </main>
      <div className="particles" />
      {showProfile && (
        <Profile
          user={user}
          onLogout={onLogout}
          onUpdate={onUpdate}
          onBack={handleBack}
        />
      )}
    </div>
  );
}

function App() {
  const [user, setUser] = useState(null);

  // Update user profile details (local only for now)
  const handleUpdate = (details) => {
    setUser(u => ({ ...u, ...details }));
  };

  const handleLogout = () => {
    setUser(null);
  };

  return user ? (
    <HomePage user={user} onLogout={handleLogout} onUpdate={handleUpdate} />
  ) : (
    <Auth onAuth={setUser} />
  );
}

export default App;
