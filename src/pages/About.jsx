import { Link } from 'react-router-dom';
import { ABOUT, ZINES, SERVICES_TITLE } from '../data/content.js';
import '../about.css';

export default function About() {
  return (
    <div className="about">
      <section className="about__head">
        <img className="about__city" src="/art/zine/city.svg" width="640" height="900" alt="" />
        <div className="container">
          <h1>{ABOUT.title}</h1>
          <p>{ABOUT.lead}</p>
        </div>
      </section>

      <section className="about__belief">
        <img className="about__crane" src="/art/zine/crane.webp" width="736" height="1101" alt="" />
        <img className="about__scaffold" src="/art/zine/scaffold.webp" width="473" height="645" alt="" />
        <div className="container">
          <div className="about__text">
            <h2>{ABOUT.belief.title}</h2>
            {ABOUT.belief.body.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      </section>

      <section className="about__name">
        <div className="container about__pair">
          <div className="about__text">
            <h2>{ABOUT.name.title}</h2>
            {ABOUT.name.body.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div className="about__desk" aria-hidden="true">
            <svg viewBox="0 0 16 16"><path d="M7 0h2v4h1V3h2V2h1v2h-1v1h-1v1h4v2h-4v1h1v1h1v2h-1v-1h-2v-1h-1v5H7v-5H6v1H4v1H3v-2h1V9h1V8H1V6h4V5H4V4H3V2h1v1h2v1h1z" /></svg>
            <img src="/art/zine/desktop.webp" width="312" height="285" alt="" />
          </div>
        </div>
      </section>

      <section className="about__how">
        <div className="container">
          <h2>{ABOUT.principlesTitle}</h2>
          <dl>{ABOUT.principles.map(([t, b]) => <div key={t}><dt>{t}</dt><dd>{b}</dd></div>)}</dl>
        </div>
      </section>

      <section className="about__services">
        <div className="container">
          <h2>{SERVICES_TITLE}</h2>
          <ul>{ZINES.map((z) => <li key={z.id}><Link to="/#story"><b>{z.name}</b><span>{z.title}</span></Link></li>)}</ul>
        </div>
      </section>

      <section className="close amber">
        <div className="container close__grid">
          <h2>Meet your Architect</h2>
          <div className="close__actions">
            <Link className="btn btn--dark" to="/book?type=consultation">Book a consultation</Link>
            <Link className="btn btn--line" to="/book?type=demo">See a solution demo</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
