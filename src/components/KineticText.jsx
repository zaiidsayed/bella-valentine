import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './KineticText.css'

export default function KineticText() {
  const sectionRef = useRef(null)
  const textRefs = useRef([])
  const lastScrollY = useRef(0)
  const velocityRef = useRef(0)

  const texts = [
    "observes patterns in chaos",
    "finds humor in the mundane",
    "questions everything twice",
    "moves through space with intention",
    "collects moments, not things",
  ]

  useEffect(() => {
    const section = sectionRef.current
    const texts = textRefs.current

    // Velocity tracking with scroll listener
    let ticking = false
    const updateVelocity = () => {
      const currentScroll = window.scrollY || document.documentElement.scrollTop
      velocityRef.current = Math.abs(currentScroll - lastScrollY.current) * 15
      lastScrollY.current = currentScroll
      
      // Apply kinetic effects
      texts.forEach((text, index) => {
        if (text) {
          const delay = index * 0.05
          const skew = Math.min(velocityRef.current * 0.04, 3)
          const stretch = 1 + Math.min(velocityRef.current * 0.004, 0.05)
          gsap.to(text, {
            skewX: index % 2 === 0 ? skew : -skew,
            scaleX: stretch,
            duration: 0.4,
            delay: delay,
            ease: 'power2.out',
          })
        }
      })
      
      ticking = false
    }
    
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateVelocity)
        ticking = true
      }
    }
    
    window.addEventListener('scroll', handleScroll, { passive: true })
    updateVelocity()

    // Scroll-triggered animations
    texts.forEach((text, index) => {
      if (text) {
        gsap.from(text, {
          x: index % 2 === 0 ? -100 : 100,
          opacity: 0,
          scrollTrigger: {
            trigger: text,
            start: 'top 80%',
            end: 'top 50%',
            scrub: 1,
          },
        })

        gsap.to(text, {
          opacity: 0.3,
          scale: 0.95,
          scrollTrigger: {
            trigger: text,
            start: 'top 50%',
            end: 'top 20%',
            scrub: 1,
          },
        })
      }
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <section className="kinetic-text" ref={sectionRef}>
      <div className="kinetic-text-container">
        {texts.map((text, index) => (
          <div
            key={index}
            className="kinetic-text-item"
            ref={el => textRefs.current[index] = el}
          >
            <span className="kinetic-text-number">0{index + 1}</span>
            <span className="kinetic-text-content readable-text">{text}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

