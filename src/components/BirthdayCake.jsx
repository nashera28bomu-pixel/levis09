export default function BirthdayCake({ glow }) {
  return <div className={glow ? 'cake glow' : 'cake'} role="img" aria-label="Cake with candles">
    <div className="tier t1" /><div className="tier t2"><div className="num">♡</div></div>
    {Array.from({ length: 11 }, (_, i) => { const a = i / 11 * 6.283; return <i key={i} className="c" style={{ left: 133 + 74 * Math.cos(a), top: 42 + 9 * Math.sin(a), zIndex: Math.sin(a) > 0 ? 4 : 3 }} /> })}
  </div>
}
