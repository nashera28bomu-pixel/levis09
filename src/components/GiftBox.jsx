import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { play } from '../audio'
export default function GiftBox({ onDone }) {
  const root = useRef(), tl = useRef(), [busy, setBusy] = useState(false)
  useEffect(() => () => tl.current?.kill(), [])
  const open = () => {
    setBusy(true); play('gift')
    const q = gsap.utils.selector(root)
    tl.current = gsap.timeline({ onComplete: onDone })
      .to(q('.ribbon'), { scaleX: .2, opacity: 0, duration: .8 })
      .to(q('.bow'), { y: -90, rotation: 40, opacity: 0, duration: .9, ease: 'power2.in' }, '-=.3')
      .to(q('.lid'), { rotationZ: -105, rotationX: 35, x: -30, duration: 1.2, ease: 'back.out(1.2)' })
      .to(q('.env'), { y: -145, scale: 1.35, boxShadow: '0 0 80px #e7c98a', duration: 1.6, ease: 'power3.out' })
      .to({}, { duration: 1 })
  }
  return <section className="on" ref={root}>
    <p>A little gift, with a lot of appreciation.</p>
    <div className="gift"><div className="env"><span className="seal">S</span></div><div className="box" /><div className="ribbon" /><div className="lid" /><div className="bow" /></div>
    <button disabled={busy} onClick={open}>UNWRAP YOUR GIFT</button></section>
}
