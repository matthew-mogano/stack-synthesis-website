import { useState, useEffect } from 'react';

function Avatar({ person, size }) {
  const [bad, setBad] = useState(false);
  const initials = person.name.split(' ').map((w) => w[0]).slice(0, 2).join('');
  return (
    <div className={`avatar ${size || ''}`}>
      {person.image_url && !bad
        ? <img src={person.image_url} alt={person.name} onError={() => setBad(true)} />
        : <span>{initials}</span>}
    </div>
  );
}

export default function PeopleGrid({ people }) {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => e.key === 'Escape' && setSelected(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <>
      <div className="people">
        {people.map((p) => (
          <button key={p.id} className="person" onClick={() => setSelected(p)}>
            <Avatar person={p} />
            <h3>{p.name}</h3>
            <p className="role">{p.role}</p>
            <span className="hint">Read bio</span>
          </button>
        ))}
      </div>

      {selected && (
        <div className="overlay" onClick={() => setSelected(null)}>
          <div className="win modal" role="dialog" aria-modal="true" aria-label={selected.name} onClick={(e) => e.stopPropagation()}>
            <div className="win-bar">
              <span className="win-dots"><i /><i /><i /></span>
              <span className="win-title">{selected.name}</span>
              <button className="win-close" onClick={() => setSelected(null)} aria-label="Close">×</button>
            </div>
            <div className="modal-body">
              <Avatar person={selected} size="lg" />
              <h2>{selected.name}</h2>
              <p className="role">{selected.role}</p>
              {selected.bio
                ? <div className="bio">{selected.bio}</div>
                : <p className="muted">No bio available.</p>}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
