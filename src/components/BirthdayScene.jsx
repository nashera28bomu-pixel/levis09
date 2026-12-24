import BirthdayCake from './BirthdayCake'
export default function BirthdayScene({ onNext }) {
  return <section className="on"><BirthdayCake />
    <h2>Smallie, there's something I've been meaning to tell you...</h2>
    <button className="s" style={{ '--d': '1.5s' }} onClick={onNext}>Show me</button></section>
}
