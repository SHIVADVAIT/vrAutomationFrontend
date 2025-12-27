import React, { useState } from 'react';
import './LeadInput.css';

const LeadInput = ({ onSubmit, loading }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!inputValue.trim()) {
      alert('Please enter at least one name');
      return;
    }

    // Split by comma and trim whitespace
    const names = inputValue
      .split(',')
      .map(name => name.trim())
      .filter(name => name.length > 0);

    if (names.length === 0) {
      alert('Please enter valid names');
      return;
    }

    onSubmit(names);
    setInputValue(''); // Clear input after submission
  };

  return (
    <div className="lead-input-container">
      <h2>📝 Input Lead Batch</h2>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Enter names separated by commas (e.g., Peter, Aditi, Ravi, Satoshi)"
            rows="4"
            disabled={loading}
          />
        </div>
        <button 
          type="submit" 
          className="submit-btn"
          disabled={loading}
        >
          {loading ? '⏳ Processing...' : '🚀 Process Batch'}
        </button>
      </form>
      <p className="help-text">
        💡 Tip: Enter multiple names separated by commas. The system will enrich each name with nationality data.
      </p>
    </div>
  );
};

export default LeadInput;
