import { Link } from 'react-router-dom';
import Hero from '../components/Hero.jsx';
import Services from '../components/Services.jsx';
import Bottleneck from '../components/Bottleneck.jsx';
import Lasts from '../components/Lasts.jsx';
import Blueprint from '../components/Blueprint.jsx';
import { FOUNDER } from '../data/content.js';
import '../home.css';

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Bottleneck />
      <Blueprint />
      <Lasts />

      <section className="founder" id="founder">
        <div className="container founder__grid">
          <div className="founder__frame">
            {FOUNDER.photo ? <img src={FOUNDER.photo} alt={FOUNDER.name} /> : <span>Portrait to come</span>}
            <img className="founder__cut" src="/art/cut-pump.webp" width="674" height="523" alt="" loading="lazy" />
          </div>
          <div className="founder__text">
            <h2>Our Founder and Lead Architect</h2>
            <p className="founder__name">{FOUNDER.name || 'Name to come'}</p>
            {FOUNDER.bio.length ? FOUNDER.bio.map((p) => <p key={p}>{p}</p>) : <p className="founder__empty">Biography to come</p>}
          </div>
        </div>
      </section>

      <section className="close amber" id="meet">
        <div className="container close__grid">
          <div>
            <h2>Meet your Architect</h2>
            <p className="lead">Bring the problem. Leave knowing what could fix it.</p>
          </div>
          <div className="close__actions">
            <Link className="btn btn--dark" to="/book?type=consultation">Book a consultation</Link>
            <Link className="btn btn--line" to="/book?type=demo">See a solution demo</Link>
          </div>
        </div>
      </section>
    </>
  );
}
