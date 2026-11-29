import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_EMAIL } from '../data/legal.js';

const linked = (text) => text.split(/(consultation page|\S+@\S+\.\w+)/).map((part, i) => {
  if (part === 'consultation page') return <Link key={i} to="/book?type=consultation">{part}</Link>;
  if (CONTACT_EMAIL && part === CONTACT_EMAIL) return <a key={i} href={`mailto:${part}`}>{part}</a>;
  return part;
});

export default function Legal({ doc }) {
  useEffect(() => {
    const before = document.title;
    document.title = `${doc.title} | Stack Synthesis`;
    return () => { document.title = before; };
  }, [doc]);

  return (
    <section className="legal sheet">
      <div className="container">
        <h1>{doc.title}</h1>
        <p className="legal__date">Effective date: {doc.date}</p>
        {doc.intro && <p>{doc.intro}</p>}
        {doc.sections.map(([heading, ...blocks], n) => (
          <section key={heading}>
            <h2>{n + 1}. {heading}</h2>
            {blocks.map((b, i) => (Array.isArray(b)
              ? <ul key={i}>{b.map((item) => <li key={item}>{item}</li>)}</ul>
              : <p key={i}>{linked(b)}</p>))}
          </section>
        ))}
      </div>
    </section>
  );
}
