import React, { useState, useEffect } from 'react';
import './App.css';
import LeadInput from './components/LeadInput';
import LeadTable from './components/LeadTable';
import axios from 'axios';
import config from './config';

function App() {
  const [leads, setLeads] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch leads from backend
  const fetchLeads = async (statusFilter = null) => {
    try {
      setLoading(true);
      const url = statusFilter 
        ? `${config.API_URL}/api/leads?status=${statusFilter}`
        : `${config.API_URL}/api/leads`;
      const response = await axios.get(url);
      setLeads(response.data.data);
      setError(null);
    } catch (err) {
      setError('Error fetching leads');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchLeads();
  }, []);

  // Handle batch submission
  const handleBatchSubmit = async (names) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await axios.post(`${config.API_URL}/api/leads/process`, { names });
      
      if (response.data.success) {
        // Refresh the leads list
        await fetchLeads(filter === 'all' ? null : filter);
      }
    } catch (err) {
      setError('Error processing batch');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Handle filter change
  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    fetchLeads(newFilter === 'all' ? null : newFilter);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🎯 Smart Lead Automation System</h1>
        <p>Enrich, Verify, and Automate Lead Processing</p>
      </header>

      <main className="app-main">
        <LeadInput onSubmit={handleBatchSubmit} loading={loading} />
        
        {error && <div className="error-message">{error}</div>}
        
        <LeadTable 
          leads={leads} 
          filter={filter} 
          onFilterChange={handleFilterChange}
          loading={loading}
        />
      </main>

      <footer className="app-footer">
        <p>VR Automations © 2025 | Built with MERN Stack</p>
      </footer>
    </div>
  );
}

export default App;
