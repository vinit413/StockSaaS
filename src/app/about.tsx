"use client";
import { useState } from "react";

export default function About() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production: Send to your email
    console.log("Contact form:", formData);
    setSubmitted(true);
  };

  return (
    <div style={{ padding: "40px 20px", maxWidth: "800px", margin: "0 auto" }}>
      {/* Header */}
      <h1 style={{ fontSize: "2rem", fontWeight: "bold", color: "#00d4ff", marginBottom: "10px" }}>
        📞 Customer Support
      </h1>
      <p style={{ color: "#888", marginBottom: "30px" }}>
        We're here to help! Reach out anytime.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "30px", marginBottom: "40px" }}>
        {/* Email Card */}
        <div style={{ background: "#1a1a1a", padding: "25px", borderRadius: "15px", textAlign: "center" }}>
          <p style={{ fontSize: "2rem", marginBottom: "10px" }}>📧</p>
          <p style={{ color: "#888", marginBottom: "5px" }}>Email Us</p>
          <a href="mailto:imperialvanta@gmail.com" style={{ color: "#00d4ff", fontSize: "1.1rem", fontWeight: "bold" }}>
            imperialvanta@gmail.com
          </a>
          <p style={{ color: "#666", fontSize: "12px", marginTop: "10px" }}>Response within 24 hours</p>
        </div>

        {/* Phone Card */}
        <div style={{ background: "#1a1a1a", padding: "25px", borderRadius: "15px", textAlign: "center" }}>
          <p style={{ fontSize: "2rem", marginBottom: "10px" }}>⏰</p>
          <p style={{ color: "#888", marginBottom: "5px" }}>Hours</p>
          <p style={{ color: "#00ff88", fontSize: "1.1rem", fontWeight: "bold" }}>
            9 AM - 6 PM IST
          </p>
          <p style={{ color: "#666", fontSize: "12px", marginTop: "10px" }}>Mon - Sat</p>
        </div>
      </div>

      {/* Contact Form */}
      <div style={{ background: "#1a1a1a", padding: "30px", borderRadius: "15px" }}>
        <h2 style={{ fontSize: "1.3rem", marginBottom: "20px" }}>💬 Send a Message</h2>
        
        {submitted ? (
          <div style={{ textAlign: "center", padding: "30px" }}>
            <p style={{ fontSize: "2rem", marginBottom: "10px" }}>✅</p>
            <p style={{ color: "#00ff88" }}>Message sent! We'll respond soon.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            <input
              type="text"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              style={{ padding: "15px", background: "#252525", border: "none", borderRadius: "10px", color: "white" }}
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              style={{ padding: "15px", background: "#252525", border: "none", borderRadius: "10px", color: "white" }}
              required
            />
            <textarea
              placeholder="How can we help?"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              rows={5}
              style={{ padding: "15px", background: "#252525", border: "none", borderRadius: "10px", color: "white", resize: "none" }}
              required
            />
            <button
              type="submit"
              style={{ padding: "15px", background: "#00d4ff", border: "none", borderRadius: "10px", color: "#000", fontWeight: "bold", cursor: "pointer" }}
            >
              📤 Send Message
            </button>
          </form>
        )}
      </div>

      {/* FAQ Section */}
      <div style={{ marginTop: "40px" }}>
        <h2 style={{ fontSize: "1.3rem", marginBottom: "20px" }}>❓ FAQ</h2>
        
        {[
          { q: "Is this real financial advice?", a: "No! This is for educational purposes only. Always do your own research." },
          { q: "How accurate are the signals?", a: "The demo uses simulated data. The premium version uses real market data." },
          { q: "Can I use this for trading?", a: "Use at your own risk. We're not SEBI registered. Consult a financial advisor." },
        ].map((faq, i) => (
          <div key={i} style={{ background: "#1a1a1a", padding: "15px", borderRadius: "10px", marginBottom: "10px" }}>
            <p style={{ fontWeight: "bold", marginBottom: "5px" }}>{faq.q}</p>
            <p style={{ color: "#888" }}>{faq.a}</p>
          </div>
        ))}
      </div>

      {/* Disclaimer */}
      <div style={{ marginTop: "40px", padding: "20px", background: "#2a1a1a", borderRadius: "10px", border: "1px solid #ff4444" }}>
        <p style={{ color: "#ff4444", fontWeight: "bold", marginBottom: "5px" }}>⚠️ Disclaimer</p>
        <p style={{ color: "#888", fontSize: "14px" }}>
          This app is for educational and informational purposes only. We are not SEBI registered advisors. 
          Nothing provided here is financial advice. Always consult with qualified financial professionals before making investment decisions.
          Past performance doesn't guarantee future results. Trade at your own risk.
        </p>
      </div>
    </div>
  );
}