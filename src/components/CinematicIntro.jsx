const d = s => ({ '--d': s + 's' })
export default function CinematicIntro({ left, year, onNext }) {
  if (left > 0) {
    const t = Math.floor(left / 1000), parts = [[Math.floor(t / 86400), 'days'], [Math.floor(t / 3600) % 24, 'hours'], [Math.floor(t / 60) % 60, 'mins'], [t % 60, 'secs']]
    return <section className="on"><p>Something beautiful begins at midnight</p>
      <div className="count">{parts.map(([v, l]) => <div key={l}><h1>{String(v).padStart(2, '0')}</h1>{l}</div>)}</div></section>
  }
  return <section className="on">
    <p className="s" style={d(.5)}>AS ONE CHAPTER ENDS, ANOTHER BEGINS...</p>
    <div className="year s" style={d(2)}>{year}</div>
    <h1 className="s" style={d(3.2)}>HAPPY BIRTHDAY,<br />KIROTE ❤️</h1>
    <p className="s" style={d(4)}>From Smiley Cymor, with love.</p>
    <button className="s" style={d(4.5)} onClick={onNext}>ENTER OUR LITTLE WORLD</button></section>
}
