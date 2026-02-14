import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './HorizontalSection.css'

export default function HorizontalSection() {
  const sectionRef = useRef(null)
  const containerRef = useRef(null)
  const itemsRef = useRef([])

  const items = [
    "curious by nature",
    "selectively social",
    "prefers quality over quantity",
    "finds beauty in details",
    "moves at her own pace",
    "observes before acting",
  ]

  useEffect(() => {
    const section = sectionRef.current
    const container = containerRef.current

    // Calculate total width needed
    const itemWidth = 400
    const gap = 80
    const totalWidth = items.length * (itemWidth + gap) - gap

    gsap.set(container, {
      width: totalWidth,
    })

    // Horizontal scroll animation
    const horizontalScroll = gsap.to(container, {
      x: () => -(totalWidth - window.innerWidth),
      ease: 'none',
      scrollTrigger: {
        id: 'horizontal-scroll',
        trigger: section,
        start: 'top top',
        end: () => `+=${totalWidth}`,
        pin: true,
        scrub: 1,
        anticipatePin: 1,
      },
    })

    // Individual item animations based on scroll progress
    const mainTrigger = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: () => `+=${totalWidth}`,
      scrub: 1,
      onUpdate: (self) => {
        items.forEach((_, index) => {
          const item = itemsRef.current[index]
          if (item) {
            const startProgress = index / items.length
            const endProgress = (index + 1) / items.length
            let itemProgress = 0
            
            if (self.progress >= startProgress && self.progress <= endProgress) {
              itemProgress = (self.progress - startProgress) / (endProgress - startProgress)
            } else if (self.progress > endProgress) {
              itemProgress = 1
            }
            
            gsap.set(item, {
              opacity: itemProgress,
              scale: 0.8 + itemProgress * 0.2,
              rotation: -5 + itemProgress * 5,
            })
          }
        })
      },
    })

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.vars.trigger === section) {
          trigger.kill()
        }
      })
    }
  }, [])

  return (
    <section className="horizontal-section" ref={sectionRef}>
      <div className="horizontal-container" ref={containerRef}>
        {items.map((item, index) => (
          <div
            key={index}
            className="horizontal-item"
            ref={el => itemsRef.current[index] = el}
          >
            <span className="horizontal-item-text">{item}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

