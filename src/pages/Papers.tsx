import { Link } from 'react-router-dom';
import { TERMS, examName, totalMarks } from '../lib/data';
import { useProgress } from '../lib/progress';

export default function Papers() {
  const { attempts } = useProgress();
  return (
    <div className="page">
      <header className="page-head">
        <h1>Question papers</h1>
        <p className="lede">Practise a full Quiz 1, Quiz 2 or End Term paper. Newest terms first.</p>
      </header>

      <div className="term-list">
        {TERMS.map((t) => (
          <section key={t.key} className="term-block">
            <h2 className="term-label">
              <span className="term-month">{t.term}</span>
              <span className="term-year">{t.year}</span>
            </h2>
            <div className="term-papers">
              {t.papers.map((p) => {
                const done = p.questions.filter((q) => attempts[`${p.id}-${q.n}`]).length;
                return (
                  <Link key={p.id} to={`/paper/${p.id}`} className="paper-card">
                    <div>
                      <h3>{examName(p)}</h3>
                      <p>
                        {p.questions.length} questions · {totalMarks(p)} marks
                      </p>
                    </div>
                    <span className="paper-done">{done ? `${done}/${p.questions.length}` : <span aria-hidden="true">→</span>}</span>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
