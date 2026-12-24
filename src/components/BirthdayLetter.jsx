import { useRef, useState } from 'react'
import gsap from 'gsap'
import letter from '../letter'
import TypewriterText from './TypewriterText'
import SignatureReveal from './SignatureReveal'
import { play } from '../audio'
export default function BirthdayLetter({ signing, onTyped, onFinale }) {
  const [skip, setSkip] = useState(false), [ready, setReady] = useState(false), paper = useRef()
  const fold = () => { setReady(false); play('paper'); gsap.to(paper.current, { rotationX: 80, scale: .6, opacity: 0, duration: 1.4, transformPerspective: 900, onComplete: onFinale }) }
  return <section className="on">
    <article ref={paper}><span className="c1">❦</span><span className="c2">❦</span>
      <h2>TO MY SMALLIE ❤️</h2><p style={{ textAlign: 'center' }}>A little something from the heart...</p>
      <TypewriterText text={letter} skip={skip} onDone={onTyped} />
      {signing && <SignatureReveal onDone={() => setReady(true)} />}
      <span className="seal" style={{ position: 'static', display: 'block', textAlign: 'center', margin: '12px auto 0' }}>S</span>
    </article>
    {!signing && <button onClick={() => setSkip(true)}>Reveal all</button>}
    {ready && <button onClick={fold}>One last thing</button>}
  </section>
}
