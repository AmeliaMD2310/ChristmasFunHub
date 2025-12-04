import React, { useState, useRef } from "react";
import treeImage from "../assets/images/tree.avif";

export default function ChristmasTree() {
  const [ornaments, setOrnaments] = useState([]);
  const treeRef = useRef(null);

  const addOrnament = (e) => {
    const tree = treeRef.current;
    if (!tree) return;
    const rect = tree.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const colors = ["red", "blue", "purple", "yellow", "orange", "pink"];
    const color = colors[Math.floor(Math.random() * colors.length)];

    setOrnaments([...ornaments, { color, x, y }]);
  };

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
        paddingTop: "20px",
      }}
    >
      <h2>Decorate the Christmas Tree 🎄</h2>
      <div
        ref={treeRef}
        onClick={addOrnament}
        style={{
          position: "relative",
          width: "400px",   // increased width
          height: "550px",  // increased height
          margin: "20px auto",
          backgroundImage: `url(${treeImage})`,
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          cursor: "pointer",
        }}
      >
        {ornaments.map((orn, index) => (
          <div
            key={index}
            style={{
              width: "15px",
              height: "15px",
              borderRadius: "50%",
              backgroundColor: orn.color,
              position: "absolute",
              top: orn.y - 7.5,
              left: orn.x - 7.5,
            }}
          />
        ))}
      </div>
      <p>Click on the tree to add ornaments!</p>
    </div>
  );
}
