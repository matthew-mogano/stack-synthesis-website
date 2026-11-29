import PeopleGrid from '../components/PeopleGrid.jsx';
import { COMPANY, HISTORY, BOARD, TEAM } from '../data/content.js';

export default function About() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1 className="display sm">About {COMPANY.name}</h1>
          <p className="lead">{COMPANY.mission}</p>
        </div>
      </section>

      <section className="section wrap" id="history">
        <h2 className="h2">Our history</h2>
        <ol className="timeline">
          {HISTORY.map(([y, t, d]) => (
            <li key={y}>
              <span className="year">{y}</span>
              <div className="win">
                <div className="win-bar"><span className="win-dots"><i /><i /><i /></span><span className="win-title">{t}</span></div>
                <div className="win-body"><p>{d}</p></div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section band" id="board">
        <div className="wrap">
          <h2 className="h2">Board of directors</h2>
          <PeopleGrid people={BOARD} />
        </div>
      </section>

      <section className="section wrap" id="team">
        <h2 className="h2">Our team</h2>
        <PeopleGrid people={TEAM} />
      </section>
    </>
  );
}
