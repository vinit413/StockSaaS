"use client";
import { useState } from "react";

interface StockAnalysis {
  symbol: string;
  action: string;
  confidence: number;
  target: string;
  stopLoss: string;
  rsi: string;
  macd: string;
  trend: string;
}

interface ChartAnalysis {
  type: string;
  trend: string;
  support: string;
  resistance: string;
  pattern: string;
  confidence: number;
}

export default function Home() {
  const [symbol, setSymbol] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<StockAnalysis | null>(null);
  const [chartResult, setChartResult] = useState<ChartAnalysis | null>(null);
  const [image, setImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Valid stock symbols list (common ones)
  const validSymbols = [
    'AAPL', 'GOOGL', 'MSFT', 'AMZN', 'META', 'NVDA', 'TSLA', 'NFLX', 'AMD', 'INTC',
    'CSCO', 'ORCL', 'IBM', 'CRM', 'ADBE', 'PYPL', 'SQ', 'SHOP', 'UBER', 'LYFT',
    'INFY', 'TCS', 'RELIANCE', 'HDFC', 'SBIN', 'ICICIBANK', 'KOTAKBANK', 'TITAN',
    'TATA', 'WIPRO', 'TECHM', 'NIFTY', 'SENSEX', 'BANKNIFTY', 'FINNIFTY',
    'JIOFIN', 'ADANIENT', 'VEDL', 'COALINDIA', 'ONGC', 'GAIL', 'NTPC', 'POWERGRID'
  ];

  // Validate stock symbol
  const validateSymbol = (sym: string): boolean => {
    // Must be 1-10 alphanumeric characters
    if (!sym || sym.length < 1 || sym.length > 10) return false;
    if (!/^[A-Za-z0-9]+$/.test(sym)) return false;
    // Check if in common list or follows pattern
    const upperSym = sym.toUpperCase();
    if (validSymbols.includes(upperSym)) return true;
    // Allow unknown but valid-looking symbols (e.g., new IPOs)
    if (/^[A-Z]{1,5}$/.test(upperSym)) return true;
    return false;
  };

  const handleAnalyze = () => {
    setError(null);
    
    if (!symbol.trim()) {
      setError('Please enter a stock symbol!');
      return;
    }

    const upperSymbol = symbol.toUpperCase().trim();
    
    // Validate symbol format
    if (!validateSymbol(upperSymbol)) {
      setError('Invalid symbol! Use 1-10 letters/numbers (e.g., AAPL, TSLA, NIFTY)');
      return;
    }

    setLoading(true);
    
    // AI Analysis simulation (replace with real API)
    setTimeout(() => {
      const signals = ['BUY', 'SELL', 'HOLD'];
      const trends = ['UPTREND', 'DOWNTREND', 'SIDEWAYS'];
      const randomSignal = signals[Math.floor(Math.random() * 3)];
      const randomTrend = trends[Math.floor(Math.random() * 3)];
      
      setResult({
        symbol: upperSymbol,
        action: randomSignal,
        confidence: Math.floor(Math.random() * 25 + 70),
        target: (Math.random() * 500 + 100).toFixed(2),
        stopLoss: (Math.random() * 50 + 80).toFixed(2),
        rsi: (Math.random() * 30 + 35).toFixed(2),
        macd: (Math.random() * 5 - 2.5).toFixed(2),
        trend: randomTrend
      });
      setLoading(false);
    }, 2500);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setError('Please upload an image file (JPG, PNG)');
        return;
      }
      
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('Image too large! Max 5MB allowed');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setChartResult(null);
        setError(null);
      };
      reader.onerror = () => {
        setError('Failed to read image. Try again.');
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeChart = () => {
    if (!image) {
      setError('Please upload a chart image first!');
      return;
    }

    setLoading(true);
    
    // Chart analysis simulation (replace with real OCR/AI)
    setTimeout(() => {
      const patterns = ['Double Bottom', 'Head & Shoulders', 'Ascending Triangle', 'Descending Triangle', 'Bull Flag', 'Bear Flag', 'Cup & Handle'];
      const trends = ['STRONG UPTREND', 'WEAK UPTREND', 'SIDEWAYS', 'WEAK DOWNTREND', 'STRONG DOWNTREND'];
      
      setChartResult({
        type: 'Chart Analysis',
        trend: trends[Math.floor(Math.random() * 5)],
        support: (Math.random() * 100 + 50).toFixed(2),
        resistance: (Math.random() * 100 + 150).toFixed(2),
        pattern: patterns[Math.floor(Math.random() * 7)],
        confidence: Math.floor(Math.random() * 20 + 75)
      });
      setLoading(false);
    }, 3000);
  };

  const clearResults = () => {
    setResult(null);
    setChartResult(null);
    setImage(null);
    setError(null);
    setSymbol('');
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0a", color: "white", padding: "20px", fontFamily: "system-ui" }}>
      {/* Header */}
      <header style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1 style={{ fontSize: "2.5rem", fontWeight: "bold", background: "linear-gradient(to right, #00d4ff, #00ff88)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          📈 Stock AI Advisor
        </h1>
        <p style={{ color: "#888", marginTop: "10px" }}>AI-Powered Stock Analysis • Charts • Signals</p>
      </header>

      {/* Error Message */}
      {error && (
        <div style={{ maxWidth: "500px", margin: "0 auto 20px", padding: "15px", background: "#3d1a1a", borderRadius: "10px", border: "1px solid #ff4444" }}>
          <p style={{ color: "#ff4444", textAlign: "center" }}>⚠️ {error}</p>
        </div>
      )}

      {/* Stock Symbol Input */}
      <div style={{ maxWidth: "500px", margin: "0 auto", marginBottom: "30px" }}>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <input
            type="text"
            value={symbol}
            onChange={(e) => {
              setSymbol(e.target.value);
              setError(null);
            }}
            placeholder="Enter stock (AAPL, TSLA, NIFTY...)"
            style={{ flex: 1, padding: "15px", fontSize: "18px", borderRadius: "10px", border: "none", background: "#1a1a1a", color: "white", minWidth: "200px" }}
            onKeyDown={(e) => e.key === "Enter" && handleAnalyze()}
          />
          <button
            onClick={handleAnalyze}
            disabled={!symbol || loading}
            style={{ padding: "15px 30px", fontSize: "18px", borderRadius: "10px", border: "none", background: loading ? "#666" : "#00d4ff", color: "white", cursor: loading ? "not-allowed" : "pointer", fontWeight: "bold" }}
          >
            {loading && !image ? "⏳ Analyzing..." : "🔍 Analyze"}
          </button>
        </div>
        <p style={{ color: "#666", fontSize: "12px", marginTop: "5px" }}>Examples: AAPL, TSLA, GOOGL, NIFTY, INFY, TCS</p>
      </div>

      {/* Stock Results */}
      {result && (
        <div style={{ maxWidth: "500px", margin: "0 auto", background: "#1a1a1a", borderRadius: "15px", padding: "25px", marginBottom: "20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
            <h2 style={{ fontSize: "1.5rem" }}>🤖 AI Analysis: {result.symbol}</h2>
            <button onClick={() => setResult(null)} style={{ background: "transparent", border: "none", color: "#666", cursor: "pointer", fontSize: "20px" }}>✕</button>
          </div>
          
          {/* Main Signal */}
          <div style={{ textAlign: "center", marginBottom: "20px", padding: "20px", borderRadius: "10px", background: result.action === "BUY" ? "#1a4d1a" : result.action === "SELL" ? "#4d1a1a" : "#2a2a1a" }}>
            <p style={{ fontSize: "3rem", fontWeight: "bold", color: result.action === "BUY" ? "#00ff88" : result.action === "SELL" ? "#ff4444" : "#ffff00" }}>
              {result.action}
            </p>
            <p style={{ color: "#888" }}>Signal • {result.trend}</p>
          </div>

          {/* Stats Grid */}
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

      {/* Chart Upload Section */}
      <div style={{ maxWidth: "500px", margin: "0 auto", marginTop: "20px" }}>
        <h3 style={{ fontSize: "1.2rem", marginBottom: "15px", color: "#00d4ff" }}>📷 Chart Image Analysis</h3>
        
        <label style={{ display: "block", padding: "20px", borderRadius: "10px", border: "2px dashed #333", cursor: "pointer", background: "#1a1a1a" }}>
          <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: "none" }} />
          {image ? (
            <div>
              <img src={image} alt="Stock chart" style={{ maxWidth: "100%", borderRadius: "10px", maxHeight: "200px", objectFit: "contain" }} />
              <p style={{ color: "#00ff88", marginTop: "10px" }}>✓ Image loaded! Click "Analyze Chart"</p>
            </div>
          ) : (
            <p style={{ color: "#666", textAlign: "center" }}>📷 Upload Stock Chart Image (JPG/PNG, max 5MB)</p>
          )}
        </label>

        {image && (
          <button
            onClick={analyzeChart}
            disabled={loading}
            style={{ width: "100%", marginTop: "15px", padding: "15px", fontSize: "18px", borderRadius: "10px", border: "none", background: loading ? "#666" : "#00ff88", color: "#000", fontWeight: "bold", cursor: loading ? "not-allowed" : "pointer" }}
          >
            {loading ? "⏳ Analyzing Chart..." : "📊 Analyze Chart"}
          </button>
        )}

        {/* Chart Results */}
        {chartResult && (
          <div style={{ marginTop: "20px", background: "#1a1a1a", borderRadius: "15px", padding: "25px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px" }}>
              <h3 style={{ fontSize: "1.3rem", color: "#00ff88" }}>📊 Chart Analysis</h3>
              <button onClick={() => { setChartResult(null); setImage(null); }} style={{ background: "transparent", border: "none", color: "#666", cursor: "pointer" }}>✕</button>
            </div>
            
            <p style={{ fontSize: "1.1rem", marginBottom: "15px" }}>Detected: <strong>{chartResult.pattern}</strong></p>
            
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <div style={{ padding: "10px", background: "#252525", borderRadius: "8px" }}>
                <p style={{ color: "#888", fontSize: "12px" }}>Trend</p>
                <p style={{ fontSize: "16px", fontWeight: "bold" }}>{chartResult.trend}</p>
              </div>
              <div style={{ padding: "10px", background: "#252525", borderRadius: "8px" }}>
                <p style={{ color: "#888", fontSize: "12px" }}>Confidence</p>
                <p style={{ fontSize: "16px", fontWeight: "bold" }}>{chartResult.confidence}%</p>
              </div>
              <div style={{ padding: "10px", background: "#252525", borderRadius: "8px" }}>
                <p style={{ color: "#888", fontSize: "12px" }}>Support</p>
                <p style={{ fontSize: "16px", fontWeight: "bold", color: "#00ff88" }}>${chartResult.support}</p>
              </div>
              <div style={{ padding: "10px", background: "#252525", borderRadius: "8px" }}>
                <p style={{ color: "#888", fontSize: "12px" }}>Resistance</p>
                <p style={{ fontSize: "16px", fontWeight: "bold", color: "#ff4444" }}>${chartResult.resistance}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer style={{ textAlign: "center", marginTop: "60px", padding: "20px", color: "#666" }}>
        <p>Stock AI Advisor © 2024 | Demo Version | Data for educational purposes only</p>
        <p style={{ fontSize: "12px", marginTop: "10px" }}>Not financial advice. Trade at your own risk.</p>
      </footer>
    </div>
  );
}