import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "./CasualNote.css";

export default function CasualNote() {
  const notesRef = useRef([]);

  const texts = [
    "i don’t really know when you stopped being just a friend — but it happened quietly.",
    "now you’re the person who distracts me the most… and somehow i don’t even try to stop it.",
    "sometimes i smile at my phone for no reason, and then i realize — oh. it’s you again.",
    "i’m not trying to rush anything. i just like this place we’re in — close, comfortable, and honest.",
  ];

  useEffect(() => {
    notesRef.current.forEach((el, i) => {
      // entrance
      gsap.fromTo(
        el,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          delay: i * 0.25,
          ease: "power3.out",
        }
      );

      // breathing motion (GT-Maru polish)
      gsap.to(el, {
        y: "+=6",
        duration: 4 + Math.random() * 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: Math.random() * 2,
      });
    });
  }, []);

  return (
    <section className="casual-wrap">
      {texts.map((text, i) => (
        <div
          key={i}
          className="casual-bubble"
          ref={(el) => (notesRef.current[i] = el)}
        >
          {text}
        </div>
      ))}
    </section>
  );
}
