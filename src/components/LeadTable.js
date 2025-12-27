import React from 'react';
import './LeadTable.css';

const LeadTable = ({ leads, filter, onFilterChange, loading }) => {
  const filteredLeads = filter === 'all' 
    ? leads 
    : leads.filter(lead => lead.status === filter);

  return (
    <div className="lead-table-container">
      <div className="table-header">
        <h2>📊 Lead Results</h2>
        <div className="filter-buttons">
          <button 
            className={filter === 'all' ? 'active' : ''}
            onClick={() => onFilterChange('all')}
          >
            All ({leads.length})
          </button>
          <button 
            className={filter === 'Verified' ? 'active verified' : 'verified'}
            onClick={() => onFilterChange('Verified')}
          >
            ✓ Verified ({leads.filter(l => l.status === 'Verified').length})
          </button>
          <button 
            className={filter === 'To Check' ? 'active to-check' : 'to-check'}
            onClick={() => onFilterChange('To Check')}
          >
            ⚠ To Check ({leads.filter(l => l.status === 'To Check').length})
          </button>
        </div>
      </div>

      {loading && <div className="loading">Loading...</div>}

      {!loading && filteredLeads.length === 0 && (
        <div className="no-data">
          <p>📭 No leads to display. Process a batch to get started!</p>
        </div>
      )}

      {!loading && filteredLeads.length > 0 && (
        <div className="table-wrapper">
          <table className="lead-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Predicted Country</th>
                <th>Confidence Score</th>
                <th>Status</th>
                <th>Synced</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map((lead) => (
                <tr key={lead._id}>
                  <td className="name-cell">{lead.name}</td>
                  <td className="country-cell">
                    <span className="country-badge">{lead.mostLikelyCountry}</span>
                  </td>
                  <td className="confidence-cell">
                    <div className="confidence-bar-container">
                      <div 
                        className="confidence-bar"
                        style={{ width: `${lead.confidenceScore}%` }}
                      />
                      <span className="confidence-text">{lead.confidenceScore}%</span>
                    </div>
                  </td>
                  <td className="status-cell">
                    <span className={`status-badge ${lead.status === 'Verified' ? 'verified' : 'to-check'}`}>
                      {lead.status === 'Verified' ? '✓ Verified' : '⚠ To Check'}
                    </span>
                  </td>
                  <td className="synced-cell">
                    {lead.synced ? (
                      <span className="synced-badge">✓ Synced</span>
                    ) : (
                      <span className="pending-badge">⏳ Pending</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default LeadTable;
