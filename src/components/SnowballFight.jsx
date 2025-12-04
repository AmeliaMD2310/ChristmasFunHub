import React, { useState, useEffect } from "react";
import snowman from "../assets/images/snowman.png";
import snowball from "../assets/images/snowball.png";
import background from "../assets/images/winterwonderland.jpg";

export default function SnowballFight() {
  const [targets, setTargets] = useState([]);
  const [score, setScore] = useState(0);

  const snowmanSize = 90;
  const snowballSize = 40;
  const containerWidth = 800;
  const containerHeight = 400;

  useEffect(() => {
    spawnTargets();
  }, []);

  const spawnTargets = () => {
    const bottomThird = containerHeight * (2 / 3);
    const newTargets = [];
    for (let i = 0; i < 3; i++) {
      newTargets.push({
        id: Date.now() + i,
        x: Math.random() * (containerWidth - snowmanSize),
        y: bottomThird + Math.random() * (containerHeight - bottomThird - snowmanSize),
        hit: false,
      });
    }
    setTargets(newTargets);
  };

  const hitTarget = (id) => {
    setTargets(targets.map((t) => (t.id === id ? { ...t, hit: true } : t)));
    setScore((prev) => prev + 1);

    setTimeout(() => {
      setTargets((prevTargets) => prevTargets.filter((t) => t.id !== id));
      const bottomThird = containerHeight * (2 / 3);
      setTargets((prev) => [
        ...prev,
        {
          id: Date.now(),
          x: Math.random() * (containerWidth - snowmanSize),
          y: bottomThird + Math.random() * (containerHeight - bottomThird - snowmanSize),
          hit: false,
        },
      ]);
    }, 200);
  };

  return (
    <div
      style={{
        width: "100%",
        maxWidth: `${containerWidth}px`,
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        minHeight: "80vh",
        paddingTop: "20px",
      }}
    >
      <h2>Snowball Fight ❄️</h2>
      <p>Score: {score}</p>
      <div
        style={{
          position: "relative",
          width: `${containerWidth}px`,
          height: `${containerHeight}px`,
          backgroundImage: `url(${background})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          overflow: "hidden",
        }}
      >
        {targets.map((target) => (
          <div
            key={target.id}
            onClick={() => !target.hit && hitTarget(target.id)}
            style={{
              position: "absolute",
              left: target.x,
              top: target.y,
              width: `${snowmanSize}px`,
              height: `${snowmanSize}px`,
              cursor: "pointer",
              transition: "transform 0.2s",
              transform: target.hit ? "scale(0.8)" : "scale(1)",
            }}
          >
            <img
              src={target.hit ? snowball : snowman}
              alt="target"
              style={{
                width: target.hit ? `${snowballSize}px` : "100%",
                height: target.hit ? `${snowballSize}px` : "100%",
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
