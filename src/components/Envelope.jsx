import { useEffect, useState } from 'react'
import { play } from '../audio'
export default function Envelope({ opening, onOpen, onDone }) {
  useEffect(() => { if (!opening) return; play('paper'); const t = setTimeout(onDone, 2600); return () => clearTimeout(t) }, [opening])
  return <section className="on">
    <div className={opening ? 'big-env opening' : 'big-env'}><div className="paper0" /><div className="front" /><div className="flap" /><span className="seal">S</span></div>
    <button disabled={opening} onClick={onOpen}>Open the envelope</button></section>
}
