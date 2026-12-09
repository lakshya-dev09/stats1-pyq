import { Link } from 'react-router-dom';
import { PAPERS, QUESTIONS, TERMS, examName, questionsForWeek } from '../lib/data';
import { WEEKS } from '../data/weeks';
import { useProgress } from '../lib/progress';

export default function Home() {
  const { attempts } = useProgress();
  const solved = QUESTIONS.filter((q) => attempts[q.uid]?.correct).length;
  const latest = TERMS[0];

  return (
    <div className="page home">
      <section className="home-intro" aria-labelledby="home-title">
        <div>
          <p className="eyebrow">IIT Madras BS · BSMA1002</p>
          <h1 id="home-title">Statistics for<br className="title-break" /> Data Science I</h1>
          <p className="lede">
            Practise {QUESTIONS.length} questions from {PAPERS.length} past papers, organised by week and exam.
          </p>
          <div className="home-actions">
            <Link className="btn btn-primary" to="/weeks">
              Practise by week <span aria-hidden="true">→</span>
            </Link>
            <Link className="link" to="/papers">Browse past papers</Link>
          </div>
        </div>

        <aside className="home-progress" aria-labelledby="progress-title">
          <h2 id="progress-title">Your progress</h2>
          <p className="home-progress-total">
            <strong>{solved}</strong> / {QUESTIONS.length} solved
          </p>
          <progress max={QUESTIONS.length} value={solved} aria-labelledby="progress-title" />
          <Link to="/saved" className="link">Saved questions <span aria-hidden="true">→</span></Link>
        </aside>
      </section>

      <div className="home-index">
        <section aria-labelledby="week-index-title">
          <div className="section-head">
            <h2 id="week-index-title">Week index</h2>
            <Link to="/weeks" className="link">Full syllabus <span aria-hidden="true">→</span></Link>
          </div>
          <div className="index-columns" aria-hidden="true">
            <span>Week</span>
            <span>Topic</span>
            <span>Questions</span>
          </div>
          <ul className="index-list">
            {WEEKS.map((week) => {
              const count = questionsForWeek(week.n).length;
              return (
                <li key={week.n}>
                  <Link to={`/week/${week.n}`} className="index-row">
                    <span className="index-number"><span className="sr-only">Week </span>{week.n}</span>
                    <span>{week.title}</span>
                    <span className="index-count">{count}<span className="sr-only"> questions</span></span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <aside className="home-sidebar">
          {latest && (
            <section aria-labelledby="latest-title">
              <div className="section-head">
                <h2 id="latest-title">Latest papers</h2>
                <span className="eyebrow">{latest.term} {latest.year}</span>
              </div>
              <ul className="index-list">
                {latest.papers.map((paper) => (
                  <li key={paper.id}>
                    <Link to={`/paper/${paper.id}`} className="latest-row">
                      <span>{examName(paper)}</span>
                      <span className="index-count">{paper.questions.length} questions</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="upload-note" aria-labelledby="upload-title">
            <h2 id="upload-title">Have a paper PDF?</h2>
            <p>Split an official IITM paper by subject and practise it in your browser.</p>
            <Link to="/upload" className="link">Upload a PDF <span aria-hidden="true">→</span></Link>
          </section>
        </aside>
      </div>
    </div>
  );
}
