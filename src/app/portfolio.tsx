"use client";
import { useState } from "react";

interface Holding {
  symbol: string;
  shares: number;
  avgPrice: number;
  currentPrice: number;
}

export default function Portfolio() {
  const [holdings, setHoldings] = useState<Holding[]>([
    { symbol: 'AAPL', shares: 10, avgPrice: 150, currentPrice: 165 },
    { symbol: 'TSLA', shares: 5, avgPrice: 800, currentPrice: 850 },
  ]);

  const totalInvested = holdings.reduce((sum, h) => sum + (h.shares * h.avgPrice), 0);
  const currentValue = holdings.reduce((sum, h) => sum + (h.shares * h.currentPrice), 0);
  const profit = currentValue - totalInvested;
  const profitPercent = ((profit / totalInvested) * 100).toFixed(2);

  return (
    <div style={{ padding: "40px 20px", maxWidth: "1200px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "2rem", fontWeight: "bold", color: "#00d4ff", marginBottom: "30px" }}>
        💼 My Portfolio
      </h1>

      {/* Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px", marginBottom: "30px" }}>
        <div style={{ background: "#1a1a1a", padding: "20px", borderRadius: "15px" }}>
          <p style={{ color: "#888", fontSize: "14px" }}>Total Invested</p>
          <p style={{ fontSize: "1.5rem", fontWeight: "bold" }}>${totalInvested.toFixed(2)}</p>
        </div>
        <div style={{ background: "#1a1a1a", padding: "20px", borderRadius: "15px" }}>
          <p style={{ color: "#888", fontSize: "14px" }}>Current Value</p>
          <p style={{ fontSize: "1.5rem", fontWeight: "bold" }}>${currentValue.toFixed(2)}</p>
        </div>
        <div style={{ background: "#1a1a1a", padding: "20px", borderRadius: "15px" }}>
          <p style={{ color: "#888", fontSize: "14px" }}>Profit/Loss</p>
          <p style={{ fontSize: "1.5rem", fontWeight: "bold", color: profit >= 0 ? "#00ff88" : "#ff4444" }}>
            {profit >= 0 ? "+" : ""}{profit.toFixed(2)} ({profitPercent}%)
          </p>
        </div>
      </div>

      {/* Holdings Table */}
      <div style={{ background: "#1a1a1a", borderRadius: "15px", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ background: "#252525" }}>
            <tr>
              <th style={{ padding: "15px", textAlign: "left", color: "#888" }}>Stock</th>
              <th style={{ padding: "15px", textAlign: "right", color: "#888" }}>Shares</th>
              <th style={{ padding: "15px", textAlign: "right", color: "#888" }}>Avg Price</th>
              <th style={{ padding: "15px", textAlign: "right", color: "#888" }}>Current</th>
              <th style={{ padding: "15px", textAlign: "right", color: "#888" }}>P/L</th>
            </tr>
          </thead>
          <tbody>
            {holdings.map((h, i) => {
              const pl = (h.currentPrice - h.avgPrice) * h.shares;
              return (
                <tr key={i} style={{ borderTop: "1px solid #333" }}>
                  <td style={{ padding: "15px", fontWeight: "bold" }}>{h.symbol}</td>
                  <td style={{ padding: "15px", textAlign: "right" }}>{h.shares}</td>
                  <td style={{ padding: "15px", textAlign: "right" }}>${h.avgPrice}</td>
                  <td style={{ padding: "15px", textAlign: "right" }}>${h.currentPrice}</td>
                  <td style={{ padding: "15px", textAlign: "right", color: pl >= 0 ? "#00ff88" : "#ff4444" }}>
                    {pl >= 0 ? "+" : ""}{pl.toFixed(2)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}