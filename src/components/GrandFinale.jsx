const d = s => ({ '--d': s + 's' })
export default function GrandFinale({ onReplay }) {
  return <section className="on">
    <h2 className="s" style={d(.5)}>HAPPY NEW YEAR, KIROTE!</h2>
    <h1 className="s" style={d(2.5)}>HAPPY BIRTHDAY, MY LOVE! ❤️</h1>
    <h1 className="s word" style={d(4.5)}>RUMION ♡</h1>
    <p className="s" style={d(5.5)}>One new year. More beautiful memories. A story worth celebrating.</p>
    <p className="s" style={d(6)}>With love, Smiley Cymor.</p>
    <button className="s" style={d(6.5)} onClick={onReplay}>REPLAY</button></section>
}
