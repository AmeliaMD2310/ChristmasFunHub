import { useState } from "react";
import img1 from "../assets/cards/img1.jpeg";
import img2 from "../assets/cards/img2.avif";
import img3 from "../assets/cards/img3.jpg";
import img4 from "../assets/cards/img4.jpg";
import img5 from "../assets/cards/img5.jpg";
import img6 from "../assets/cards/img6.jpg";
import img7 from "../assets/cards/img7.webp";
import img8 from "../assets/cards/img8.webp";
import img9 from "../assets/cards/img9.jpg";
import img10 from "../assets/cards/img10.jpg";

export default function ChristmasCard() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedGreeting, setSelectedGreeting] = useState(null);
  const [showCard, setShowCard] = useState(false);

  const images = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10];

  const greetings = [
    "Wishing you a warm and cozy Christmas!",
    "May your holidays be filled with joy and laughter!",
    "Sending love and holiday cheer!",
    "Have a magical Christmas season!",
    "Warm wishes for a bright and happy Christmas!",
    "May your home be filled with peace and joy.",
    "Wishing you comfort, joy, and wonder.",
    "Merry Christmas to you and your family!",
    "Hope your Christmas shines with happiness.",
    "Enjoy a beautiful and blessed Christmas Day!",
  ];

  const generateCard = () => {
    if (!selectedImage || !selectedGreeting) {
      alert("Please choose an image and greeting 😊");
      return;
    }
    setShowCard(true);
  };

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "900px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        minHeight: "80vh",
        padding: "20px",
      }}
    >
      <h2>🎄 Christmas Card Builder</h2>

      {/* IMAGE SELECTOR */}
      <h3>Select an Image</h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: "10px",
          marginBottom: "20px",
          width: "100%",
        }}
      >
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Card option ${index + 1}`}
            onClick={() => setSelectedImage(img)}
            style={{
              width: "100%",
              height: "100px",
              objectFit: "cover",
              borderRadius: "8px",
              cursor: "pointer",
              border: selectedImage === img ? "4px solid red" : "2px solid #ccc",
            }}
          />
        ))}
      </div>

      {/* GREETING SELECTOR */}
      <h3>Select a Greeting</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px", width: "100%" }}>
        {greetings.map((text, index) => (
          <div
            key={index}
            onClick={() => setSelectedGreeting(text)}
            style={{
              padding: "10px",
              backgroundColor: selectedGreeting === text ? "#eaffea" : "#fff",
              border: selectedGreeting === text ? "3px solid green" : "1px solid #aaa",
              borderRadius: "8px",
              cursor: "pointer",
              color: "#000",
            }}
          >
            {text}
          </div>
        ))}
      </div>

      <button
        onClick={generateCard}
        style={{
          padding: "10px 20px",
          marginTop: "20px",
          cursor: "pointer",
          borderRadius: "8px",
        }}
      >
        Generate Card
      </button>

      {/* FINAL CARD */}
      {showCard && (
        <div
          style={{
            marginTop: "30px",
            width: "500px",
            height: "350px",
            position: "relative",
            borderRadius: "12px",
            overflow: "hidden",
            boxShadow: "0 0 10px rgba(0,0,0,0.3)",
          }}
        >
          <img
            src={selectedImage}
            alt="Final card"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "20px",
              left: "50%",
              transform: "translateX(-50%)",
              color: "#fff",
              textShadow: "2px 2px 5px rgba(0,0,0,0.7)",
              fontSize: "1.5rem",
              fontWeight: "bold",
              textAlign: "center",
              padding: "0 10px",
            }}
          >
            {selectedGreeting}
          </div>
        </div>
      )}
    </div>
  );
}
