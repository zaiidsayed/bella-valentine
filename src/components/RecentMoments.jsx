import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import "./RecentMoments.css"

export default function RecentMoments() {
  const cardsRef = useRef([])

  useEffect(() => {
    gsap.to(cardsRef.current, {
      y: i => (i % 2 === 0 ? -8 : 8),
      rotation: i => (i % 2 === 0 ? -1 : 1),
      duration: 7,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
      stagger: 0.3,
    })
  }, [])

  const photos = [
    { img: "/bella_now1.jpg", text: "you look beautiful in ways you don’t even notice." },
    { img: "/bella_now.jpg", text: "how did i get this lucky?" },
    { img: "/bella_now3.jpg", text: "soft… but it stays with me." },
  ]

  return (
    <section className="recent-section">
      <h2 className="recent-title">still you</h2>

      <p className="recent-sub">
        just closer now.
      </p>

      <div className="recent-photos">
        {photos.map((item, i) => (
          <div
            key={i}
            className="recent-card"
            ref={el => (cardsRef.current[i] = el)}
          >
            <img src={item.img} alt="" />
            <p>{item.text}</p>
          </div>
        ))}
      </div>

      <p className="recent-sign">
        — and somehow, that matters more
      </p>
    </section>
  )
}
