import { useEffect, useRef, useState } from 'react'
import Lenis from '@studio-freight/lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Routes, Route } from 'react-router-dom'

import Hero from './components/Hero'
import HangingMemories from './components/HangingMemories'
import PresentBella from './components/PresentBella'
import LoveLetter from './components/LoveLetter'
import {useLocation} from 'react-router-dom'
import BackgroundLayer from './components/BackgroundLayer'
import NoiseOverlay from './components/NoiseOverlay'
import FloatingCrumbs from './components/FloatingCrumbs'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const lenisRef = useRef(null)
  const [lenisReady, setLenisReady] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      smoothTouch: false,
    })

    lenisRef.current = lenis
    setLenisReady(true)

    let frameId

    function raf(time) {
      lenis.raf(time)
      ScrollTrigger.update()
      frameId = requestAnimationFrame(raf)
    }

    frameId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(frameId)
      lenis.destroy()
    }
  }, [])

  // ✅ THIS FIXES YOUR PROBLEM
  useEffect(() => {
    window.scrollTo(0, 0)

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    }
  }, [location.pathname])
  

  return (
    <div className="app">
      <BackgroundLayer />
      <NoiseOverlay />
      <FloatingCrumbs />

      <div className="debug-badge">
        Render OK · Lenis {lenisReady ? 'ready' : 'booting'}
      </div>

      <main className="content-layer">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <HangingMemories />
              </>
            }
          />

          <Route path="/present" element={<PresentBella />} />
          <Route path="/letter" element={<LoveLetter />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
