import { useEffect, useState } from 'react'
import { Music, Volume2, Keyboard } from 'lucide-react'
import { prefs, toggle, stop } from '../audio'
export default function AudioController() {
  const [, set] = useState(0)
  useEffect(() => stop, [])
  return <nav>{[['music', Music], ['effects', Volume2], ['typing', Keyboard]].map(([k, I]) =>
    <button key={k} aria-pressed={prefs[k]} onClick={() => { toggle(k); set(x => x + 1) }}><I size={14} />{prefs[k] ? 'On' : 'Off'} {k}</button>)}</nav>
}
