import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import './Hey.css';

function Hey() {
  const [name, setName] = useState('');
  const [submittedName, setSubmittedName] = useState('');
  const navigate = useNavigate();

  function sendMyName() {
    if (name.trim() !== '') {
      setSubmittedName(name);
      navigate('/hello');
      setName('');
       
    }

  }

  return (
    <div className="hey-container">
      <h2>Enter Your Name</h2>
      <input
        type="text"
        placeholder="Your name..."
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={sendMyName}>Send My Name</button>

      {submittedName && (
        <p className="hey-message">Hello, {submittedName}! 👋</p>
      )}
    </div>
  );
}

export default Hey;
