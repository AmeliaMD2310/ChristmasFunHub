import React, { useState, useEffect } from "react";
import santaImage from "../assets/images/sleepingsanta.jpg";

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const christmas = new Date(now.getFullYear(), 11, 25);
      if (now > christmas) christmas.setFullYear(now.getFullYear() + 1);
      const diff = christmas - now;

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    const interval = setInterval(updateCountdown, 1000);
    updateCountdown();
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "500px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        minHeight: "80vh",
        paddingTop: "40px",
      }}
    >
      <h2>Countdown to Christmas 🎄</h2>
      <img
        src={santaImage}
        alt="Sleeping Santa"
        style={{
        width: "100%",          // increase the width relative to container
        maxWidth: "600px",     // allow a bigger maximum size
        margin: "20px auto",
        display: "block",
        borderRadius: "12px",
  }}
/>

    <p style={{ fontSize: "60px", fontWeight: "bold" }}>
    {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s
    </p>


    </div>
  );
}
