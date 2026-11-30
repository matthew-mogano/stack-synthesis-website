import { Link } from 'react-router-dom';
import Hero from '../components/Hero.jsx';
import Services from '../components/Services.jsx';
import Bottleneck from '../components/Bottleneck.jsx';
import Lasts from '../components/Lasts.jsx';
import Blueprint from '../components/Blueprint.jsx';
import '../home.css';

const TOOLS = { pipe: [935, 239], wrench: [239, 857], driver: [455, 113], tape: [335, 941], keys: [233, 491], pliers: [209, 695], hammer: [473, 1106] };

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Bottleneck />
      <Blueprint />
      <Lasts />

      <section className="close amber meet" id="meet">
        <div className="meet__tools" aria-hidden="true">
          {Object.entries(TOOLS).map(([t, [w, h]]) => <img key={t} className={`meet__${t}`} src={`/art/tools/${t}.webp`} width={w} height={h} alt="" />)}
        </div>
        <div className="container close__grid">
          <div>
            <h2>Meet your Architect</h2>
            <p className="lead">Bring the problem. Leave knowing what could fix it.</p>
          </div>
          <div className="close__actions">
            <Link className="btn btn--dark" to="/book?type=consultation">Book a consultation</Link>
          </div>
        </div>
      </section>
    </>
  );
}
