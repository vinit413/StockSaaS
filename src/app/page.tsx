"use client";
import { useState } from "react";

export default function Home() {
  const [symbol, setSymbol] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [image, setImage] = useState<string | null>(null);

  const analyzeStock = () => {
    if (!symbol) return;
    setLoading(true);
    
    // Simple AI simulation (replace with real API later)
    setTimeout(() => {
      const signals = {
        BUY: { action: "BUY", target: (Math.random() * 500 + 100).toFixed(2), stopLoss: (Math.random() * 50 + 80).toFixed(2), confidence: Math.floor(Math.random() * 20 + 80) },
        SELL: { action: "SELL", target: (Math.random() * 100 + 50).toFixed(2), stopLoss: (Math.random() * 50 + 100).toFixed(2), confidence: Math.floor(Math.random() * 20 + 75) },
        HOLD: { action: "HOLD", target: "0", stopLoss: "0", confidence: Math.floor(Math.random() * 30 + 50) }
      };
      
      const randomSignal = Math.random();
      const signal = randomSignal < 0.4 ? signals.BUY : randomSignal < 0.7 ? signals.SELL : signals.HOLD;
      
      setResult({ symbol: symbol.toUpperCase(), ...signal, rsi: (Math.random() * 30 + 40).toFixed(2), macd: (Math.random() * 5 - 2).toFixed(2) });
      setLoading(false);
    }, 2000);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0a", color: "white", padding: "20px", fontFamily: "system-ui" }}>
      {/* Header */}
      <header style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1 style={{ fontSize: "2.5rem", fontWeight: "bold", background: "linear-gradient(to right, #00d4ff, #00ff88)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          📈 Stock AI Advisor
        </h1>
        <p style={{ color: "#888", marginTop: "10px" }}>AI-Powered Stock Analysis</p>
      </header>

      {/* Search Box */}
      <div style={{ maxWidth: "500px", margin: "0 auto", marginBottom: "30px" }}>
        <div style={{ display: "flex", gap: "10px" }}>
          <input
            type="text"
            value={symbol}
            onChange={(e) => setSymbol(e.target.value.toUpperCase())}
            placeholder="Enter stock symbol (AAPL, TSLA, NIFTY...)"
            style={{ flex: 1, padding: "15px", fontSize: "18px", borderRadius: "10px", border: "none", background: "#1a1a1a", color: "white" }}
            onKeyDown={(e) => e.key === "Enter" && analyzeStock()}
          />
          <button
            onClick={analyzeStock}
            disabled={!symbol || loading}
            style={{ padding: "15px 30px", fontSize: "18px", borderRadius: "10px", border: "none", background: loading ? "#666" : "#00d4ff", color: "white", cursor: loading ? "not-allowed" : "pointer", fontWeight: "bold" }}
          >
            {loading ? "⏳" : "🔍 Analyze"}
          </button>
        </div>
      </div>

      {/* Image Upload */}
      <div style={{ maxWidth: "500px", margin: "0 auto", marginBottom: "30px" }}>
        <label style={{ display: "block", padding: "20px", borderRadius: "10px", border: "2px dashed #333", textAlign: "center", cursor: "pointer" }}>
          <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: "none" }} />
          {image ? (
            <img src={image} alt="Stock chart" style={{ maxWidth: "100%", borderRadius: "10px" }} />
          ) : (
            <p style={{ color: "#666" }}>📷 Upload Stock Chart Image</p>
          )}
        </label>
      </div>

      {/* Results */}
      {result && (
        <div style={{ maxWidth: "500px", margin: "0 auto", background: "#1a1a1a", borderRadius: "15px", padding: "25px" }}>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "20px" }}>🤖 AI Analysis: {result.symbol}</h2>
          
          {/* Signal */}
          <div style={{ textAlign: "center", marginBottom: "20px", padding: "20px", borderRadius: "10px", background: result.action === "BUY" ? "#1a4d1a" : result.action === "SELL" ? "#4d1a1a" : "#2a2a1a" }}>
            <p style={{ fontSize: "3rem", fontWeight: "bold", color: result.action === "BUY" ? "#00ff88" : result.action === "SELL" ? "#ff4444" : "#ffff00" }}>
              {result.action}
            </p>
            <p style={{ color: "#888" }}>Signal</p>
          </div>

          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
            <div style={{ padding: "15px", background: "#252525", borderRadius: "10px" }}>
              <p style={{ color: "#888", fontSize: "14px" }}>Confidence</p>
              <p style={{ fontSize: "24px", fontWeight: "bold" }}>{result.confidence}%</p>
            </div>
            <div style={{ padding: "15px", background: "#252525", borderRadius: "10px" }}>
              <p style={{ color: "#888", fontSize: "14px" }}>RSI</p>
              <p style={{ fontSize: "24px", fontWeight: "bold" }}>{result.rsi}</p>
            </div>
            <div style={{ padding: "15px", background: "#252525", borderRadius: "10px" }}>
              <p style={{ color: "#888", fontSize: "14px" }}>Target</p>
              <p style={{ fontSize: "24px", fontWeight: "bold", color: "#00ff88" }}>${result.target}</p>
            </div>
            <div style={{ padding: "15px", background: "#252525", borderRadius: "10px" }}>
              <p style={{ color: "#888", fontSize: "14px" }}>Stop Loss</p>
              <p style={{ fontSize: "24px", fontWeight: "bold", color: "#ff4444" }}>${result.stopLoss}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}