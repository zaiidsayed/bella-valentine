import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import "./HangingMemories.css"
import Reveal from "./Reveal"
import { useNavigate } from "react-router-dom"
export default function HangingMemories() {
  const cardsRef = useRef([])
  const navigate = useNavigate()
  useEffect(() => {
    gsap.to(cardsRef.current, {
      rotation: i => (i % 2 === 0 ? -2 : 2),
      y: i => (i % 2 === 0 ? -10 : 10),
      duration: 6,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
      stagger: 0.4,
    })
  }, [])

  const photos = [
    { img: "/bella1.jpg", text: "you were this tiny once🥺." },
    { img: "/bella2.jpg", text: "still the same eyes." },
    { img: "/bella3.jpg", text: "somehow softer now." },
    // ⛔ REMOVE bella4 unless it exists
  ]

  return (
    <Reveal>
    <section className="hanging-section section">
    <h2 className="hanging-title">
  Little Bella 🐼
</h2>

      <p className="hanging-sub">
      Your tiny moments, captured forever.💖
      </p>

      <div className="rope" />

      <div className="photos">
        {photos.map((item, i) => (
          <div
            key={i}
            className="photo-card"
            ref={el => (cardsRef.current[i] = el)}
          >
            <img src={item.img} alt="" />
            <p>{item.text}</p>
          </div>
        ))}
      </div>

      <p className="hanging-sign">
        — from someone who never stopped noticing
      </p>

      <button
        className="next-btn"
        onClick={() => navigate("/present")}
      >
        See the Bella I fell for →
      </button>
    </section>
    </Reveal>
  )
}