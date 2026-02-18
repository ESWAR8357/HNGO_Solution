export default function QueryForm({ onSubmit, loading, history, limit, setLimit }) {
  const examples = [
    { text: "Show all users", icon: "👥" },
    { text: "Find users from Bangalore", icon: "🌆" },
    { text: "Get users older than 25", icon: "🎂" },
    { text: "Show users from Mumbai", icon: "🏙️" },
    { text: "Show all orders", icon: "📦" },
    { text: "Find delivered orders", icon: "✅" }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const q = e.target.question.value.trim();
    if (!q) return;
    onSubmit(q);
  };

  const handleExampleClick = (example) => {
    const input = document.querySelector('input[name="question"]');
    input.value = example;
    input.focus();
  };

  return (
    <div>
      <form className="form" onSubmit={handleSubmit}>
        <div className="input-wrapper">
          <span className="input-icon">🔍</span>
          <input
            name="question"
            className="input"
            placeholder="Ask anything... e.g., Show all users from Bangalore"
            autoComplete="off"
          />
        </div>
        <div className="limit-control">
          <label>Limit:</label>
          <input
            type="number"
            value={limit}
            onChange={(e) => setLimit(parseInt(e.target.value) || 10)}
            min="1"
            max="100"
            className="limit-input"
          />
        </div>
        <button className="button" disabled={loading}>
          {loading ? (
            <>
              <span className="spinner"></span>
              Thinking...
            </>
          ) : (
            <>
              🚀 Run Query
            </>
          )}
        </button>
      </form>
      
      <div className="examples-section">
        <div className="examples-header">
          <span className="examples-title">💡 Quick Examples</span>
        </div>
        <div className="examples-grid">
          {examples.map((ex, i) => (
            <button
              key={i}
              onClick={() => handleExampleClick(ex.text)}
              className="example-chip"
            >
              <span className="chip-icon">{ex.icon}</span>
              <span className="chip-text">{ex.text}</span>
            </button>
          ))}
        </div>
      </div>

      {history && history.length > 0 && (
        <div className="history-section">
          <div className="history-header">🕒 Recent Queries</div>
          <div className="history-list">
            {history.map((item, i) => (
              <div
                key={i}
                onClick={() => handleExampleClick(item.question)}
                className="history-item"
              >
                <span className="history-text">{item.question}</span>
                <span className="history-time">
                  {new Date(item.timestamp).toLocaleTimeString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
