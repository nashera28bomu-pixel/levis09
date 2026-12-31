import BirthdayCake from './BirthdayCake'
export default function CakeScene({ onNext }) {
  return <section className="on"><BirthdayCake glow /><h2>Make a wish, my love.</h2>
    <button onClick={onNext}>Blow a kiss to the new year</button></section>
}
