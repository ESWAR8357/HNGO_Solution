import { useState } from "react";
import QueryForm from "./components/QueryForm";
import ResultView from "./components/ResultView";
import { askMongo } from "./api";

export default function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [queryHistory, setQueryHistory] = useState([]);
  const [limit, setLimit] = useState(10);

  const handleQuery = async (question) => {
    try {
      setLoading(true);
      setError("");
      const res = await askMongo(question, limit);
      console.log("=== Frontend Response ===");
      console.log("Full response:", res);
      console.log("Data:", res.data);
      console.log("Data length:", res.data?.length);
      setResult(res);
      setQueryHistory(prev => [{ question, timestamp: new Date() }, ...prev.slice(0, 4)]);
    } catch (err) {
      console.error("=== Frontend Error ===", err);
      setError(err.response?.data?.error || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <div className="logo">🔮 MongoDB NLP</div>
        <div className="stats">
          <span className="stat-badge">✨ AI Powered</span>
          <span className="stat-badge">⚡ Real-time</span>
        </div>
      </header>

      <div className="card">
        <div className="title">Ask MongoDB in English</div>
        <div className="subtitle">
          AI-powered natural language MongoDB query engine
        </div>

        <QueryForm onSubmit={handleQuery} loading={loading} history={queryHistory} limit={limit} setLimit={setLimit} />

        {error && (
          <div className="error">
            <span className="error-icon">⚠️</span>
            <span>{error}</span>
          </div>
        )}
      </div>

      <ResultView result={result} loading={loading} />
    </div>
  );
}
