export default function BirthdayCake({ glow }) {
  return <div className={glow ? 'cake glow' : 'cake'} role="img" aria-label="Cake with 19 candles">
    <div className="tier t1" /><div className="tier t2"><div className="num">19</div></div>
    {Array.from({ length: 19 }, (_, i) => { const a = i / 19 * 6.283; return <i key={i} className="c" style={{ left: 133 + 74 * Math.cos(a), top: 42 + 9 * Math.sin(a), zIndex: Math.sin(a) > 0 ? 4 : 3 }} /> })}
  </div>
}
