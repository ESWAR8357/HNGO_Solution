import React from "react";

function ResultView({ result, loading }) {
  if (loading) {
    return (
      <div className="results-container">
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Analyzing your query...</p>
        </div>
      </div>
    );
  }

  if (!result) return null;

  if (result.error) {
    return (
      <div className="error-box">
        <span className="error-icon">❌</span>
        <div>
          <strong>Error</strong>
          <p>{result.error}</p>
        </div>
      </div>
    );
  }

  const dataArray = Array.isArray(result.data) ? result.data : result.data ? [result.data] : [];

  if (dataArray.length === 0) {
    return (
      <div className="results-container">
        <div className="empty-box">
          <div className="empty-icon">📄</div>
          <h3>No Results Found</h3>
          <p>Try adjusting your query or use one of the examples above</p>
        </div>
      </div>
    );
  }

  return (
    <div className="results-container">
      <div className="results-header">
        <h3>📊 Results</h3>
        <span className="results-count">{dataArray.length} {dataArray.length === 1 ? 'item' : 'items'}</span>
      </div>

      {result.generatedQuery && (
        <div className="query-info">
          <span className="query-label">🔧 Generated Query:</span>
          <code className="query-code">
            {JSON.stringify(result.generatedQuery, null, 2)}
          </code>
        </div>
      )}

      <div className="cards-grid">
        {dataArray.map((item, index) => (
          <div key={index} className="data-card">
            <div className="card-header">
              <span className="card-number">#{index + 1}</span>
            </div>
            <div className="card-content">
              {Object.entries(item)
                .filter(([key]) => !key.startsWith('_') && key !== '__v' && key !== 'createdAt' && key !== 'updatedAt')
                .map(([key, value]) => (
                  <div key={key} className="data-row">
                    <strong>{key}:</strong>
                    <span className={`value-${key}`}>{value?.toString()}</span>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ResultView;
