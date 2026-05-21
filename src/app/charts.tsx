"use client";
import { useEffect } from "react";

declare global {
  interface Window {
    TradingView: any;
  }
}

export default function Charts() {
  useEffect(() => {
    // Load TradingView script
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/tv.js";
    script.async = true;
    script.onload = () => {
      if (window.TradingView) {
        new window.TradingView.widget({
          autosize: true,
          symbol: "NASDAQ:AAPL",
          interval: "D",
          timezone: "Asia/Kolkata",
          theme: "dark",
          style: "1",
          locale: "en",
          toolbar_bg: "#0a0a0a",
          enable_publishing: false,
          allow_symbol_change: true,
          container_id: "tradingview_chart",
          hide_side_toolbar: false,
          studies: ["RSI@tv-basicstudies", "MACD@tv-basicstudies"],
        });
      }
    };
    document.head.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return (
    <div style={{ padding: "20px", maxWidth: "1400px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "2rem", fontWeight: "bold", color: "#00d4ff", marginBottom: "20px", textAlign: "center" }}>
        📈 Live Trading Charts
      </h1>
      <p style={{ color: "#888", textAlign: "center", marginBottom: "20px" }}>
        Real-time charts powered by TradingView
      </p>
      
      {/* Symbol Search */}
      <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginBottom: "20px", flexWrap: "wrap" }}>
        {['AAPL', 'TSLA', 'GOOGL', 'MSFT', 'AMZN', 'NVDA', 'AMD', 'INFY', 'TCS', 'NIFTY'].map(sym => (
          <button
            key={sym}
            onClick={() => window.location.reload()}
            style={{
              padding: "10px 20px",
              background: "#1a1a1a",
              border: "1px solid #333",
              borderRadius: "8px",
              color: "white",
              cursor: "pointer"
            }}
          >
            {sym}
          </button>
        ))}
      </div>

      {/* TradingView Chart Container */}
      <div 
        id="tradingview_chart"
        style={{ 
          height: "600px", 
          width: "100%",
          background: "#0a0a0a",
          borderRadius: "15px",
          overflow: "hidden"
        }}
      />

      {/* Chart Info */}
      <div style={{ marginTop: "20px", padding: "20px", background: "#1a1a1a", borderRadius: "10px" }}>
        <p style={{ color: "#888", fontSize: "14px" }}>
          📊 Charts powered by TradingView • Free for educational purposes<br/>
          ⚠️ Not financial advice • Trade at your own risk
        </p>
      </div>
    </div>
  );
}