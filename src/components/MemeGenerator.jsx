import React, { useState } from "react";
import meme1 from "../assets/memes/meme1.jpeg";
import meme2 from "../assets/memes/meme2.jpeg";
import meme3 from "../assets/memes/meme3.jpg";
import meme4 from "../assets/memes/meme4.jpg";
import meme5 from "../assets/memes/meme5.jpg";
import meme6 from "../assets/memes/meme6.jpg";
import meme7 from "../assets/memes/meme7.png";
import meme8 from "../assets/memes/meme8.avif";
import meme9 from "../assets/memes/meme9.avif";

export default function MemeGenerator() {
  const memes = [meme1, meme2, meme3, meme4, meme5, meme6, meme7, meme8, meme9];
  const [currentMeme, setCurrentMeme] = useState(null);

  const generateMeme = () => {
    const randomIndex = Math.floor(Math.random() * memes.length);
    setCurrentMeme(memes[randomIndex]);
  };

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "600px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        minHeight: "80vh",
        paddingTop: "40px",
      }}
    >
      <h2>🎅 Christmas Meme Generator</h2>
      <button
        onClick={generateMeme}
        style={{ padding: "10px 20px", margin: "10px 0", cursor: "pointer" }}
      >
        Generate Meme
      </button>
      {currentMeme && (
        <div
          style={{
            width: "500px",
            height: "350px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "rgba(255,255,255,0.2)",
            borderRadius: "12px",
            overflow: "hidden",
            boxShadow: "0 0 10px rgba(0,0,0,0.3)",
            marginTop: "10px",
          }}
        >
          <img
            src={currentMeme}
            alt="Random Meme"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        </div>
      )}
    </div>
  );
}
