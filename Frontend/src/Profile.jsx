
import { useState } from 'react';
import './Profile.css';

export default function Profile(props) {
  // fallback for missing props
  const { user = {}, onLogout = () => {}, onUpdate = () => {}, onBack = () => {} } = props;
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    gender: user.gender || '',
    age: user.age || '',
    nationality: user.nationality || '',
    phone: user.phone || '',
    occupation: user.occupation || '',
    birthday: user.birthday || '',
    bio: user.bio || ''
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = e => {
    e.preventDefault();
    setEditing(false);
    onUpdate(form);
  };

  return (
    <div className="profile-modal-bg">
      <div className="profile-modal">
        {/* Back Arrow */}
        <div className="profile-back-arrow" onClick={onBack} title="Back to secrets">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#b6e0fe" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
        </div>
        <h2 className="mystic-title">Your Soul Profile</h2>
        <div className="profile-detail"><b>Email:</b> {user.email || <span className="profile-missing">(not set)</span>}</div>
        {editing ? (
          <form onSubmit={handleSave} className="profile-form">
            <label>
              Gender:
              <select name="gender" value={form.gender} onChange={handleChange}>
                <option value="">Select</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="prefer not to say">Prefer not to say</option>
                <option value="other">Other</option>
              </select>
            </label>
            <label>
              Age:
              <input name="age" value={form.age} onChange={handleChange} type="number" min="0" />
            </label>
            <label>
              Nationality:
              <input name="nationality" value={form.nationality} onChange={handleChange} />
            </label>
            <label>
              Phone:
              <input name="phone" value={form.phone} onChange={handleChange} type="tel" />
            </label>
            <label>
              Occupation:
              <input name="occupation" value={form.occupation} onChange={handleChange} />
            </label>
            <label>
              Birthday:
              <input name="birthday" value={form.birthday} onChange={handleChange} type="date" />
            </label>
            <label>
              Bio:
              <textarea name="bio" value={form.bio} onChange={handleChange} rows={2} maxLength={120} style={{width:'100%',resize:'vertical',marginTop:'0.5em'}} placeholder="Describe yourself in a few words..." />
            </label>
            <button className="glow-btn" type="submit">Save</button>
          </form>
        ) : (
          <>
            <div className="profile-detail"><b>Gender:</b> {user.gender || <span className="profile-missing">(not set)</span>}</div>
            <div className="profile-detail"><b>Age:</b> {user.age || <span className="profile-missing">(not set)</span>}</div>
            <div className="profile-detail"><b>Nationality:</b> {user.nationality || <span className="profile-missing">(not set)</span>}</div>
            <div className="profile-detail"><b>Phone:</b> {user.phone || <span className="profile-missing">(not set)</span>}</div>
            <div className="profile-detail"><b>Occupation:</b> {user.occupation || <span className="profile-missing">(not set)</span>}</div>
            <div className="profile-detail"><b>Birthday:</b> {user.birthday || <span className="profile-missing">(not set)</span>}</div>
            <div className="profile-detail"><b>Bio:</b> {user.bio || <span className="profile-missing">(not set)</span>}</div>
            <button className="glow-btn" onClick={() => setEditing(true)} style={{marginTop:'1em'}}>Edit</button>
          </>
        )}
        <button className="glow-btn profile-logout" onClick={onLogout}>Log Out</button>
      </div>
    </div>
  );
}
