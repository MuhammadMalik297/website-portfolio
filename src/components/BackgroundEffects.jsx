import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export default function BackgroundEffects() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.45,
  });

  useEffect(() => {
    const onMove = (event) => {
      setPosition({
        x: event.clientX - 220,
        y: event.clientY - 220,
      });
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <div className="background-shell" aria-hidden="true">
        <motion.div
          className="spotlight"
          animate={{ x: position.x, y: position.y }}
          transition={{ type: "spring", stiffness: 50, damping: 18 }}
        />
        <div className="backdrop-grid" />
        <div className="backdrop-noise" />
        <div className="backdrop-glow backdrop-glow-a" />
        <div className="backdrop-glow backdrop-glow-b" />
      </div>
    </>
  );
}