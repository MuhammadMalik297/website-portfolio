import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [enabled] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(pointer:fine)").matches;
  });

  const [active, setActive] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!enabled) return undefined;

    const handleMove = (event) => {
      setPosition({ x: event.clientX, y: event.clientY });
    };

    const handleOver = (event) => {
      setActive(Boolean(event.target.closest("a, button")));
    };

    window.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseover", handleOver);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseover", handleOver);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        className={`cursor-ring ${active ? "is-active" : ""}`}
        animate={{ x: position.x, y: position.y }}
        transition={{ type: "spring", stiffness: 320, damping: 24, mass: 0.35 }}
      />
      <motion.div
        className={`cursor-dot ${active ? "is-active" : ""}`}
        animate={{ x: position.x, y: position.y }}
        transition={{ type: "spring", stiffness: 700, damping: 30, mass: 0.2 }}
      />
    </>
  );
}