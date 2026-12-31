import { useEffect, useState } from 'react'
import { Music, Volume2, Keyboard } from 'lucide-react'
import { prefs, toggle, stop, setVolume } from '../audio'
export default function AudioController() {
  const [, set] = useState(0)
  useEffect(() => stop, [])
  return <nav>{[['music', Music], ['effects', Volume2], ['typing', Keyboard]].map(([k, I]) =>
    <button key={k} aria-pressed={prefs[k]} onClick={() => { toggle(k); set(x => x + 1) }}><I size={14} />{prefs[k] ? 'On' : 'Off'} {k}</button>)}<input type="range" min="0" max="1" step=".1" aria-label="Volume" defaultValue={prefs.vol} onChange={e => setVolume(+e.target.value)} /></nav>
}
