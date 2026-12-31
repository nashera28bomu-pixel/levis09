export default function BirthdayScene({ onNext }) {
  return <section className="on">
    <h1 className="word" aria-label="RUMION">{[...'RUMION'].map((c, i) => <span key={i} className="s" style={{ '--d': .4 + i * .35 + 's' }}>{c}</span>)}</h1>
    <div className="heart">♥</div>
    <p className="s" style={{ '--d': '3s' }}>Two hearts. One beautiful story. A new chapter.</p>
    <button className="s" style={{ '--d': '3.8s' }} onClick={onNext}>See our moments</button></section>
}
