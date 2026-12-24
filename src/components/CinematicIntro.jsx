const d = s => ({ '--d': s + 's' })
export default function CinematicIntro({ onNext }) {
  return <section className="on">
    <div className="big s" style={{ ...d(.8), color: 'var(--gold)', textShadow: '0 0 50px #e7c98a' }}>19</div>
    <p className="s" style={d(2)}>Some people make life a little more meaningful just by being in it...</p>
    <h1 className="s" style={d(3.8)}>HAPPY 19TH BIRTHDAY<br />LEVIS ❤️</h1>
    <button className="s" style={d(4.4)} onClick={onNext}>OPEN YOUR SURPRISE</button>
  </section>
}
