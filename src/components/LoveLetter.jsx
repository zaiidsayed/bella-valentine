import { useEffect } from "react"
import { gsap } from "gsap"
import "./LoveLetter.css"

export default function LoveLetter() {

  useEffect(() => {
    gsap.fromTo(".letter-container", 
      {
        opacity: 0,
        y: 40
      },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        clearProps: "all"
      }
    )
  }, [])

  return (
    <section className="letter-section">
      <div className="letter-container">

        <div className="letter-header">
          <h1 className="letter-title">
            To the love<br />of my life
          </h1>

          <img 
            src="/heart-illustration.jpeg"
            alt="cute heart"
            className="letter-illustration"
          />
        </div>

        <div className="letter-body">
          <p>
            Dearest Bella,
          </p>

          <p>
            Happy Valentine's Day ❤️  
            This is my first Valentine with you, so forgive me if I don’t say everything perfectly…and sorry for making u wait for so long just for my silly website for u
          </p>

          <p>
            Every day with you feels like something out of a dream.  
            You make me laugh, you make me think, and most of all — you make me feel loved.
          </p>

          <p>
            I’m grateful for every moment we’ve shared.  
            Even the ordinary moments become magical with you.
          </p>

          <p>
            As long as we have each other, I know we can overcome anything.
          </p>

          <p className="letter-closing">
            With all my love,<br />
            <span className="letter-signature">zaid~</span>
          </p>

        </div>

        <img src="/cutepic.jpeg" className="sticker sticker-1" alt="decorative sticker" />
        <img src="/cutepic1.jpeg" className="sticker sticker-2" alt="decorative sticker" />
        <img src="/cutepic2.jpeg" className="sticker sticker-3" alt="decorative sticker" />
        <img src="/cutepic3.jpeg" className="sticker sticker-4" alt="decorative sticker" />

      </div>
    </section>
  )
}
