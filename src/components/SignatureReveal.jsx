import { useEffect, useRef } from 'react'
import gsap from 'gsap'
export default function SignatureReveal({ onDone }) {
  const ref = useRef()
  useEffect(() => {
    const c = gsap.context(() => {
      gsap.timeline({ delay: .7, onComplete: onDone })
        .to('#line', { width: '100%', duration: 1.2 })
        .to('.ink text', { strokeDashoffset: 0, duration: 2.5, ease: 'none' })
        .to('.ink text', { fillOpacity: 1, duration: .6 })
        .from('p', { opacity: 0, duration: .8 })
    }, ref)
    return () => c.revert()
  }, [])
  return <div ref={ref}><div id="line" />
    <svg className="ink" viewBox="0 0 320 64" aria-label="Smiley Cymor"><text x="4" y="46">Smiley Cymor ❤️</text></svg>
    <p>Made with genuine appreciation. Just for you.</p></div>
}
