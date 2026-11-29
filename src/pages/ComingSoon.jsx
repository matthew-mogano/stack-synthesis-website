import { Link } from 'react-router-dom';

export default function ComingSoon({ title, line = 'This page has not been built yet.' }) {
  return (
    <section className="soon">
      <div className="container">
        <h1 className="display-s">{title}</h1>
        <p className="lead">{line}</p>
        <Link className="btn" to="/">Back to home</Link>
      </div>
    </section>
  );
}
