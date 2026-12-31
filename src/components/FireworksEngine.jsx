import { useEffect, useRef } from 'react'
import { play } from '../audio'
export default function FireworksEngine({ scene }) {
  const ref = useRef(), P = useRef([])
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const c = ref.current, x = c.getContext('2d'), mob = innerWidth < 700
    const size = () => { c.width = innerWidth; c.height = innerHeight }; size(); addEventListener('resize', size)
    const dust = Array.from({ length: mob ? 30 : 70 }, () => [Math.random(), Math.random(), Math.random() * 1.6 + .4])
    let id
    const draw = t => {
      x.clearRect(0, 0, c.width, c.height); x.fillStyle = '#e7c98a'
      for (const [a, b, r] of dust) { x.globalAlpha = .25 + .25 * Math.sin(t / 700 + a * 20); x.beginPath(); x.arc(a * c.width, (((b - t / 60000 * r) % 1) + 1) % 1 * c.height, r, 0, 7); x.fill() }
      P.current = P.current.filter(p => p.l > 0)
      for (const p of P.current) { x.globalAlpha = p.l; x.strokeStyle = p.c; x.lineWidth = 2; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(p.x - p.u * 3, p.y - p.v * 3); x.stroke(); p.x += p.u; p.y += p.v; p.v += .025; p.u *= .985; p.v *= .985; p.l = Math.max(0, p.l - .012) }
      id = requestAnimationFrame(draw)
    }
    id = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(id); removeEventListener('resize', size) }
  }, [])
  useEffect(() => {
    const count = { INTRO: 7, CAKE: 8, GRAND_FINALE: 18 }[scene] || 0, mob = innerWidth < 700
    const timers = Array.from({ length: count }, (_, i) => setTimeout(() => {
      const col = ['#e7c98a', '#e0324f', '#fff4dc', '#ff9b45'][i % 4], bx = innerWidth * (.1 + Math.random() * .8), by = innerHeight * (.08 + Math.random() * .4)
      for (let k = 0; k < (mob ? 45 : 90); k++) { const a = Math.random() * 6.283, s = Math.random() * 3.5 + .5; P.current.push({ x: bx, y: by, u: Math.cos(a) * s, v: Math.sin(a) * s, l: 1, c: col }) }
      play('fireworks')
    }, i * 650))
    return () => timers.forEach(clearTimeout)
  }, [scene])
  return <canvas ref={ref} aria-hidden="true" />
}
