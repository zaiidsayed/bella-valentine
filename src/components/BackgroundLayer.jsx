import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./BackgroundLayer.css";

export default function BackgroundLayer() {
  const bubblesRef = useRef([]);

  useEffect(() => {
    bubblesRef.current.forEach((bubble, i) => {
      const speed = 0.2 + Math.random() * 0.4;

      gsap.to(bubble, {
        y: `+=${40 + Math.random() * 60}`,
        x: `+=${20 + Math.random() * 40}`,
        duration: 20 + i * 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    });
  }, []);

  return (
    <div className="bg-layer">
      <div className="bubble pink" ref={el => bubblesRef.current[0] = el} />
      <div className="bubble peach" ref={el => bubblesRef.current[1] = el} />
      <div className="bubble blue" ref={el => bubblesRef.current[2] = el} />
      <div className="bubble violet" ref={el => bubblesRef.current[3] = el} />
    </div>
  );
}
