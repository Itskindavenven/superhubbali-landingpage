"use client";
import { useState } from "react";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  function handleSubmit() {
    if (!email || !email.includes("@")) {
      setError(true);
      setTimeout(() => setError(false), 1500);
      return;
    }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="waitlist-success">
        ✓ &nbsp;Anda sudah terdaftar. Kami akan menghubungi Anda dengan detail akses prioritas.
      </div>
    );
  }

  return (
    <div className="waitlist-form reveal reveal-delay-1" style={{ marginTop: "40px" }}>
      <input
        type="email"
        className="waitlist-input"
        placeholder="your@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={error ? { borderColor: "rgba(255,80,80,0.5)" } : {}}
        onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
      />
      <button className="btn-primary" onClick={handleSubmit}>
        Daftar Sekarang →
      </button>
    </div>
  );
}
