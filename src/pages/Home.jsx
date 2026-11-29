import { Link } from 'react-router-dom';
import Hero from '../components/Hero.jsx';
import Services from '../components/Services.jsx';
import Bottleneck from '../components/Bottleneck.jsx';
import Lasts from '../components/Lasts.jsx';
import Blueprint from '../components/Blueprint.jsx';
import '../home.css';

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Bottleneck />
      <Blueprint />
      <Lasts />

      <section className="close amber" id="meet">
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
