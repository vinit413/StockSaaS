"use client";
import { useState } from "react";

export interface Plan {
  id: string;
  name: string;
  price: number;
  priceDisplay: string;
  features: string[];
  color: string;
}

export const plans: Plan[] = [
  {
    id: "free",
    name: "Free",
    price: 0,
    priceDisplay: "Free",
    features: [
      "5 analyses per day",
      "Basic indicators (RSI, MACD)",
      "Photo upload",
      "Email support"
    ],
    color: "#666"
  },
  {
    id: "pro",
    name: "Pro",
    price: 799,
    priceDisplay: "₹799/mo",
    features: [
      "Unlimited analyses",
      "25 technical indicators",
      "Priority support",
      "Custom alerts",
      "Historical data"
    ],
    color: "#00d4ff"
  },
  {
    id: "elite",
    name: "Elite",
    price: 2499,
    priceDisplay: "₹2499/mo",
    features: [
      "All Pro features",
      "API access",
      "Batch analysis",
      "White-label",
      "Dedicated support"
    ],
    color: "#00ff88"
  }
];

export default function PaymentSection({ onSubscribe }: { onSubscribe?: (planId: string) => void }) {
  const [loading, setLoading] = useState<string | null>(null);

  const handleSubscribe = async (plan: Plan) => {
    if (plan.id === "free") {
      onSubscribe?.("free");
      return;
    }

    setLoading(plan.id);
    alert("Payment coming June 1st! Try Free plan for now.");
    setLoading(null);
  };

  return (
    <div style={{ padding: "40px 20px", maxWidth: "1200px", margin: "0 auto" }}>
      <h2 style={{ textAlign: "center", fontSize: "2rem", marginBottom: "10px", color: "white" }}>
        💰 Choose Your Plan
      </h2>
      <p style={{ textAlign: "center", color: "#888", marginBottom: "40px" }}>
        Payment coming June 1st! Start with Free for now.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
        {plans.map((plan) => (
          <div
            key={plan.id}
            style={{
              background: "#1a1a1a",
              borderRadius: "15px",
              padding: "30px",
              border: "2px solid " + plan.color,
              textAlign: "center"
            }}
          >
            <h3 style={{ fontSize: "1.5rem", color: plan.color, marginBottom: "10px" }}>
              {plan.name}
            </h3>
            <p style={{ fontSize: "2.5rem", fontWeight: "bold", color: "white", marginBottom: "20px" }}>
              {plan.priceDisplay}
            </p>
            <ul style={{ textAlign: "left", marginBottom: "30px", listStyle: "none", padding: 0 }}>
              {plan.features.map((feature, i) => (
                <li key={i} style={{ padding: "10px 0", color: "#ccc", borderBottom: "1px solid #333" }}>
                  ✓ {feature}
                </li>
              ))}
            </ul>
            <button
              onClick={() => handleSubscribe(plan)}
              disabled={loading !== null}
              style={{
                width: "100%",
                padding: "15px",
                fontSize: "1.1rem",
                borderRadius: "10px",
                border: "none",
                background: plan.color,
                color: plan.id === "free" ? "#ccc" : "#000",
                fontWeight: "bold",
                cursor: "pointer"
              }}
            >
              {loading === plan.id ? "⏳" : plan.id === "free" ? "Get Started" : "Coming June"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}