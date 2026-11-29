import { Link } from 'react-router-dom';
import { COMPANY } from '../data/content.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__row">
        <p className="footer__line">{COMPANY.name}. {COMPANY.motto}.</p>
        <nav className="footer__links" aria-label="Footer">
          <Link to="/#story">What we do</Link>
          <Link to="/#blueprint">Blueprint</Link>
          <Link to="/about">About us</Link>
          <Link to="/contact">Contact us</Link>
          <Link to="/book?type=consultation">Consultation</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Service</Link>
        </nav>
        <p className="footer__legal">© {new Date().getFullYear()} {COMPANY.name}</p>
      </div>
    </footer>
  );
}
