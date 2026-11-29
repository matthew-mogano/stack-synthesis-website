import { Link, useLocation } from 'react-router-dom';
import { COMPANY } from '../data/content.js';

export default function Navbar() {
  const { pathname } = useLocation();
  const booking = pathname === '/book' || pathname === '/contact';
  return (
    <header className="nav">
      <div className="container nav__bar">
        <Link to="/" className="brand">
          <img src="/brand/logo-mark.png" width="388" height="366" alt="" />
          {COMPANY.name}
        </Link>
        {booking
          ? <Link className="nav__link" to="/">Back to home</Link>
          : <nav className="nav__links" aria-label="Main">
              <Link className="nav__link" to="/about">About us</Link>
              <Link className="nav__link" to="/book?type=consultation">Book</Link>
            </nav>}
      </div>
    </header>
  );
}
