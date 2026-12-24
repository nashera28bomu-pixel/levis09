import { useEffect, useState } from 'react'
import { start } from '../audio'
import AudioController from './AudioController'
import FireworksEngine from './FireworksEngine'
import CinematicIntro from './CinematicIntro'
import BirthdayScene from './BirthdayScene'
import GiftBox from './GiftBox'
import Envelope from './Envelope'
import BirthdayLetter from './BirthdayLetter'
import GrandFinale from './GrandFinale'
export default function ExperienceController() {
  const [s, go] = useState('INTRO')
  useEffect(() => { scrollTo(0, 0) }, [s === 'SIGNATURE_REVEAL' ? 'LETTER_TYPING' : s])
  return <><div className="rays" /><FireworksEngine scene={s} /><AudioController />
    {s === 'INTRO' && <CinematicIntro onNext={() => { start(); go('BIRTHDAY_SCENE') }} />}
    {s === 'BIRTHDAY_SCENE' && <BirthdayScene onNext={() => go('GIFT_BOX')} />}
    {s === 'GIFT_BOX' && <GiftBox onDone={() => go('ENVELOPE_REVEAL')} />}
    {(s === 'ENVELOPE_REVEAL' || s === 'LETTER_OPENING') && <Envelope opening={s === 'LETTER_OPENING'} onOpen={() => go('LETTER_OPENING')} onDone={() => go('LETTER_TYPING')} />}
    {(s === 'LETTER_TYPING' || s === 'SIGNATURE_REVEAL') && <BirthdayLetter signing={s === 'SIGNATURE_REVEAL'} onTyped={() => go('SIGNATURE_REVEAL')} onFinale={() => go('GRAND_FINALE')} />}
    {s === 'GRAND_FINALE' && <GrandFinale onReplay={() => go('INTRO')} />}
  </>
}
