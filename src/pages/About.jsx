import { Link } from 'react-router-dom';
import DraftField from '../components/DraftField.jsx';
import { FOUNDER } from '../data/content.js';
import '../about.css';

export default function About() {
  return (
    <section className="about">
      <DraftField />
      <div className="container about__grid">
        <div className="about__print">
          <img className="about__plan" src="/art/blueprint.webp" width="960" height="960" alt="" />
          <div className="about__frame"><img src={FOUNDER.photo} alt={`Portrait of ${FOUNDER.name}`} width="538" height="748" /></div>
          <img className="about__cut" src="/art/cut-pump.webp" width="674" height="523" alt="" />
        </div>
        <div>
          <h1>{FOUNDER.headline}</h1>
          <p className="about__name">{FOUNDER.name}</p>
          {FOUNDER.bio.map((p) => <p className="about__bio" key={p}>{p}</p>)}
          <div className="actions">
            <Link className="btn" to="/book?type=consultation">Book your Architect</Link>
            <Link className="btn about__contact" to="/contact">Contact us</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
