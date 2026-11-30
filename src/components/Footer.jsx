import { Link } from 'react-router-dom';
import { COMPANY } from '../data/content.js';
import { CONTACT_EMAIL } from '../data/legal.js';

const COLUMNS = [
  ['Explore', [['/#story', 'What we do'], ['/#blueprint', 'The Blueprint']]],
  ['Company', [['/about', 'About us'], ['/contact', 'Contact us']]],
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Link to="/"><img src="/brand/logo-lockup.webp" width="668" height="688" alt={`${COMPANY.name} home`} loading="lazy" /></Link>
            <p>{COMPANY.motto}</p>
          </div>
          <nav className="footer__columns" aria-label="Footer">
            {COLUMNS.map(([title, links]) => (
              <div key={title}>
                <h2>{title}</h2>
                <ul>{links.map(([to, label]) => <li key={to}><Link to={to}>{label}</Link></li>)}</ul>
              </div>
            ))}
            <div>
              <h2>Get started</h2>
              <ul>
                <li><Link to="/book?type=consultation">Book a consultation</Link></li>
                <li><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
              </ul>
            </div>
          </nav>
        </div>
        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} {COMPANY.name}</p>
          <nav aria-label="Legal">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
