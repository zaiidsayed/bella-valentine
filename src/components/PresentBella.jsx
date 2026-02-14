import { useEffect } from "react"
import { gsap } from "gsap"
import { useNavigate } from "react-router-dom"
import "./PresentBella.css"

export default function PresentBella() {
  const navigate = useNavigate()

  useEffect(() => {
    // animate INNER instead of memory-item
    gsap.fromTo(".memory-inner", 
      {
        opacity: 0,
        y: 80,
        rotate: -6
      },
      {
        opacity: 1,
        y: 0,
        rotate: 0,
        duration: 1.4,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "all"
      }
    )

    gsap.fromTo(".present-title",
      {
        opacity: 0,
        y: -40
      },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.4,
        clearProps: "all"
      }
    )

    gsap.fromTo(".present-button",
      {
        opacity: 0,
        y: 40
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        delay: 1,
        clearProps: "all"
      }
    )
  }, [])

  const photos = [
    { src: "/bella_now.jpg", caption: "that look again..." },
    { src: "/bella_now1.jpg", caption: "my dramatic queen" },
    { src: "/bella_now2.jpg", caption: "still my favorite smile" },
    { src: "/bella4.jpg", caption: "how are you even real?" },
    { src: "/bella5.jpg", caption: "those eyes." },
    { src: "/bella6.jpg", caption: "my safe place" },
    { src: "/bella7.jpg", caption: "soft but dangerous" },
    { src: "/bella8.jpg", caption: "this one melts me" },
    { src: "/bella9.jpg", caption: "i fell right here" },
    { src: "/bella10.jpg", caption: "how do you do this?" },
    { src: "/bella11.jpg", caption: "still obsessed" },
    { src: "/bella12.jpg", caption: "my pretty girl" },
    { src: "/bella13.jpg", caption: "my always" },
    { src: "/bella14.jpg", caption: "my bella ❤️" },
  ]

  return (
    <section className="present-section">
      <h2 className="present-title">
        The Bella I fell for(my sweety)❤️
      </h2>

      <div className="memory-wall">
        {photos.map((photo, index) => (
          <div className="memory-item" key={index}>
            <div className="memory-inner">
              <img src={photo.src} alt="bella memory" />
              <p className="memory-caption">{photo.caption}</p>
            </div>
          </div>
        ))}
      </div>

      <button
        className="present-button"
        onClick={() => navigate("/letter")}
      >
        Read something from my heart →
      </button>
    </section>
  )
}
