import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import photos from '../photos'
export default function PhotoGallery({ onNext }) {
  const [list, setList] = useState(null), [i, setI] = useState(0), [paused, setPaused] = useState(false), x = useRef(null)
  useEffect(() => { Promise.all(photos.map(p => new Promise(res => { const im = new Image(); im.onload = () => res(p); im.onerror = () => res(null); im.src = p.src }))).then(r => setList(r.filter(Boolean))) }, [])
  const n = list?.length || 0, step = d => setI(v => (v + d + n) % n)
  useEffect(() => { if (paused || n < 2) return; const t = setTimeout(() => step(1), 5000); return () => clearTimeout(t) }, [i, paused, n])
  return <section className="on"><h2>Our little moments</h2>
    {n > 0 ? <>
      <div className="polaroid" onTouchStart={e => { x.current = e.touches[0].clientX }} onTouchEnd={e => { const dx = e.changedTouches[0].clientX - x.current; if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1) }}>
        <div className="frame">{list.map((p, k) => <img key={p.src} src={p.src} alt={p.caption} className={k === i ? 'show' : ''} />)}</div>
        <p>{list[i].caption}</p></div>
      <div className="row"><button aria-label="Previous" onClick={() => step(-1)}><ChevronLeft /></button>
        <button aria-label={paused ? 'Resume' : 'Pause'} onClick={() => setPaused(!paused)}>{paused ? <Play /> : <Pause />}</button>
        <button aria-label="Next" onClick={() => step(1)}><ChevronRight /></button></div>
      <small>{i + 1} / {n}</small></> : <p>{list ? 'And the story continues...' : 'Gathering memories...'}</p>}
    <button onClick={onNext}>A gift for you</button></section>
}
