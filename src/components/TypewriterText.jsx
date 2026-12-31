import { useEffect, useRef, useState } from 'react'
import { play } from '../audio'
export default function TypewriterText({ text, skip, onDone }) {
  const [n, setN] = useState(0), chars = Array.from(text), done = skip || n >= chars.length
  useEffect(() => {
    if (done) { onDone(); return }
    const prev = chars[n - 1]
    const t = setTimeout(() => { setN(n + 1); if (n % 3 === 0) play('typing') }, n === 0 ? 1200 : '.!?'.includes(prev) ? 230 : prev === ',' ? 110 : 24)
    return () => clearTimeout(t)
  }, [n, done])
  const end = useRef()
  useEffect(() => { const r = end.current?.getBoundingClientRect(); if (!done && r && r.bottom > innerHeight - 70) scrollBy(0, 90) }, [n])
  return <div ref={end} id="text" className={done ? '' : 'typing'}>{done ? text : chars.slice(0, n).join('')}</div>
}
