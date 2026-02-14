import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import './FloatingCrumbs.css'

export default function FloatingCrumbs() {
  const crumbsRef = useRef([])

  useEffect(() => {
    crumbsRef.current.forEach((el, i) => {
      if (!el) return

      gsap.to(el, {
        y: `+=${20 + Math.random() * 40}`,
        x: `+=${-20 + Math.random() * 40}`,
        duration: 6 + Math.random() * 6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: i * 0.3,
      })
    })
  }, [])

  return (
    <div className="crumb-layer">
      {Array.from({ length: 10 }).map((_, i) => (
        <span
          key={i}
          className="crumb"
          ref={el => crumbsRef.current[i] = el}
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
        >
          {['·', '+', '—', '×'][i % 4]}
        </span>
      ))}
    </div>
  )
}
