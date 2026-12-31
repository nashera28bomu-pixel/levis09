import { useEffect, useState } from 'react'
import { start } from '../audio'
import AudioController from './AudioController'
import FireworksEngine from './FireworksEngine'
import CinematicIntro from './CinematicIntro'
import BirthdayScene from './BirthdayScene'
import GiftBox from './GiftBox'
import Envelope from './Envelope'
import BirthdayLetter from './BirthdayLetter'
import PhotoGallery from './PhotoGallery'
import CakeScene from './CakeScene'
import GrandFinale from './GrandFinale'
export default function ExperienceController() {
  const [s, go] = useState('INTRO')
  const TARGET = Date.parse('2027-01-01T00:00:00+03:00') // midnight, Africa/Nairobi
  const [now, setNow] = useState(Date.now())
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t) }, [])
  const left = new URLSearchParams(location.search).has('preview') ? 0 : Math.max(0, TARGET - now)
  useEffect(() => { scrollTo(0, 0) }, [s === 'SIGNATURE_REVEAL' ? 'LETTER_TYPING' : s])
  return <><div className="rays" /><div className="flare" />{Array.from({ length: 12 }, (_, i) => <i key={i} className="petal" style={{ left: i * 8.3 + '%', animationDelay: -i * 1.7 + 's', animationDuration: 9 + i % 5 * 2 + 's' }} />)}<FireworksEngine scene={left ? 'WAIT' : s} /><AudioController />
    {s === 'INTRO' && <CinematicIntro left={left} year={new Date(TARGET + 3 * 36e5).getUTCFullYear()} onNext={() => { start(); go('BIRTHDAY_SCENE') }} />}
    {s === 'BIRTHDAY_SCENE' && <BirthdayScene onNext={() => go('SLIDESHOW')} />}
    {s === 'SLIDESHOW' && <PhotoGallery onNext={() => go('GIFT_BOX')} />}
    {s === 'GIFT_BOX' && <GiftBox onDone={() => go('ENVELOPE_REVEAL')} />}
    {(s === 'ENVELOPE_REVEAL' || s === 'LETTER_OPENING') && <Envelope opening={s === 'LETTER_OPENING'} onOpen={() => go('LETTER_OPENING')} onDone={() => go('LETTER_TYPING')} />}
    {(s === 'LETTER_TYPING' || s === 'SIGNATURE_REVEAL') && <BirthdayLetter signing={s === 'SIGNATURE_REVEAL'} onTyped={() => go('SIGNATURE_REVEAL')} onFinale={() => go('CAKE')} />}
    {s === 'CAKE' && <CakeScene onNext={() => go('GRAND_FINALE')} />}
    {s === 'GRAND_FINALE' && <GrandFinale onReplay={() => go('INTRO')} />}
  </>
}
