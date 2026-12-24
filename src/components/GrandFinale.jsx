import BirthdayCake from './BirthdayCake'
const d = s => ({ '--d': s + 's' })
export default function GrandFinale({ onReplay }) {
  return <section className="on"><BirthdayCake glow />
    <h2 className="s" style={d(1)}>THE WORLD IS BETTER WITH YOU IN IT, SMALLIE.</h2>
    <h1 className="s" style={d(3.5)}>HAPPY 19TH BIRTHDAY, LEVIS! ❤️</h1>
    <p className="s" style={d(4.5)}>"May your new chapter be filled with God's grace, endless possibilities and beautiful victories."</p>
    <p className="s" style={d(5)}>— SMILEY CYMOR ❤️</p>
    <button className="s" style={d(5.5)} onClick={onReplay}>REPLAY YOUR SURPRISE</button></section>
}
