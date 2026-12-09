import { Link } from 'react-router-dom';
import { WEEKS } from '../data/weeks';
import { questionsForWeek } from '../lib/data';
import { useProgress } from '../lib/progress';

const GROUPS = [
  { label: 'Descriptive statistics', weeks: [1, 2, 3, 4] },
  { label: 'Counting', weeks: [5, 6] },
  { label: 'Probability', weeks: [7, 8] },
  { label: 'Random variables', weeks: [9, 10, 11, 12] },
];

export default function Weeks() {
  const { attempts } = useProgress();
  return (
    <div className="page">
      <header className="page-head">
        <h1>Practise by week</h1>
        <p className="lede">
          Review the key ideas and formulas, then work through past questions for that topic.
        </p>
      </header>

      {GROUPS.map((g) => (
        <section key={g.label} className="section">
          <h2 className="group-label">{g.label}</h2>
          <div className="week-grid">
            {g.weeks.map((n) => {
              const w = WEEKS.find((x) => x.n === n)!;
              const qs = questionsForWeek(n);
              const done = qs.filter((q) => attempts[q.uid]?.correct).length;
              const pct = qs.length ? Math.round((done / qs.length) * 100) : 0;
              return (
                <Link key={n} to={`/week/${n}`} className="week-card">
                  <span className="week-num">Week {n}</span>
                  <div className="week-topic">
                    <h3>{w.title}</h3>
                    <p>{w.tagline}</p>
                  </div>
                  <div>
                    <div className="progress" aria-hidden="true">
                      <span style={{ width: `${pct}%` }} />
                    </div>
                    <div className="progress-label">{done}/{qs.length} solved</div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
