import React from "react";
import { motion } from "framer-motion";

const shapes = [
  { size: 100, top: "10%", left: "5%", color: "#00ADB5" },
  { size: 120, top: "60%", left: "80%", color: "#00ADB5" },
  { size: 80, top: "30%", left: "50%", color: "#00ADB5" },
  { size: 150, top: "80%", left: "20%", color: "#00ADB5" },
];

const BackgroundShapes = () => {
  return (
    <div className="absolute inset-0 overflow-hidden -z-10">
      {shapes.map((s, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full opacity-20 blur-3xl"
          style={{
            width: s.size,
            height: s.size,
            top: s.top,
            left: s.left,
            background: s.color,
          }}
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 10 + i * 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

export default BackgroundShapes;
