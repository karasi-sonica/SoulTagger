import { useState } from 'react';
import './Auth.css';

export default function Auth({ onAuth }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    // Placeholder: Replace with real backend call
    if (email && password) {
      // Simulate user check
      if (isLogin) {
        // Simulate login success for demo
        if (email === 'user@example.com' && password === 'password') {
          onAuth({ email });
        } else {
          setError('Guardian cannot find your soul. Check your credentials.');
        }
      } else {
        // Simulate sign up
        if (email !== 'user@example.com') {
          onAuth({ email });
        } else {
          setError('This soul is already bound. Try logging in.');
        }
      }
    } else {
      setError('Both fields are required.');
    }
  };

  return (
    <div className="guardian-bg">
      <div className="angel-glow" />
      <main className="guardian-container">
        <div className="angel-icon" aria-label="Guardian Angel" />
        <h1 className="mystic-title">{isLogin ? 'Welcome Back, Seeker' : 'Begin Your Soul Journey'}</h1>
        <p className="mystic-desc">
          {isLogin
            ? 'Enter your credentials to pass through the veil.'
            : 'Sign up to be watched over by your guardian.'}
        </p>
        <form className="secret-form" onSubmit={handleSubmit}>
          <input
            className="secret-input"
            type="email"
            placeholder="Ethereal Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            autoComplete="username"
          />
          <input
            className="secret-input"
            type="password"
            placeholder="Sacred Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            autoComplete={isLogin ? 'current-password' : 'new-password'}
          />
          <button className="glow-btn" type="submit">{isLogin ? 'Enter Sanctuary' : 'Bind Soul'}</button>
        </form>
        {error && <div className="secret-confirm" style={{ background: 'rgba(255,0,0,0.08)', color: '#ffb6b6' }}>{error}</div>}
        <div style={{ marginTop: '1.5rem', color: '#b6e0fe', cursor: 'pointer', textDecoration: 'underline' }}
          onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? 'New soul? Begin your journey.' : 'Already bound? Return to login.'}
        </div>
      </main>
      <div className="particles" />
    </div>
  );
}
