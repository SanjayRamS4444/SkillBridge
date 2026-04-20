import { useEffect, useState } from 'react';
import { assessmentAPI } from '../../services/api';
import toast from 'react-hot-toast';
import { BookOpen, CheckCircle } from 'lucide-react';

export default function Assessments() {
  const [assessments, setAssessments] = useState([]);
  const [results, setResults] = useState([]);
  const [active, setActive] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([assessmentAPI.getAll(), assessmentAPI.getMyResults()])
      .then(([a, r]) => { setAssessments(a.data); setResults(r.data); })
      .finally(() => setLoading(false));
  }, []);

  const startAssessment = async (id) => {
    const res = await assessmentAPI.getOne(id);
    setActive(res.data);
    setAnswers({});
    setResult(null);
  };

  const submitAssessment = async () => {
    if (Object.keys(answers).length < active.questions.length)
      return toast.error('Answer all questions');
    try {
      const res = await assessmentAPI.submit(active._id, { answers });
      setResult(res.data);
      setResults(prev => [...prev, { assessment: active, ...res.data }]);
    } catch (err) {
      toast.error('Submission failed');
    }
  };

  const takenIds = new Set(results.map(r => r.assessment?._id));

  if (loading) return <div className="spinner" />;

  if (active && !result) return (
    <div style={{ maxWidth: 700 }}>
      <h2 className="font-bold mb-1" style={{ fontSize: '1.4rem' }}>{active.title}</h2>
      <p className="text-muted text-sm mb-3">{active.skillCategory} · {active.questions.length} questions</p>
      {active.questions.map((q, i) => (
        <div key={i} className="card mb-2">
          <p className="font-semibold mb-2">{i + 1}. {q.question}</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {q.options.map((opt, j) => (
              <label key={j} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', padding: '0.5rem', borderRadius: 8, background: answers[i] === j ? 'rgba(99,102,241,0.15)' : 'transparent', border: `1px solid ${answers[i] === j ? 'var(--primary)' : 'transparent'}` }}>
                <input type="radio" name={`q${i}`} checked={answers[i] === j} onChange={() => setAnswers({ ...answers, [i]: j })} />
                <span className="text-sm">{opt}</span>
              </label>
            ))}
          </div>
        </div>
      ))}
      <div className="flex gap-2">
        <button className="btn btn-secondary" onClick={() => setActive(null)}>Cancel</button>
        <button className="btn btn-primary" onClick={submitAssessment}>Submit</button>
      </div>
    </div>
  );

  if (result) return (
    <div className="card" style={{ maxWidth: 500, textAlign: 'center' }}>
      <CheckCircle size={48} color={result.percentage >= 50 ? 'var(--success)' : 'var(--danger)'} style={{ margin: '0 auto 1rem' }} />
      <h2 className="font-bold mb-1">Assessment Complete!</h2>
      <p className="text-muted mb-3">{active.title}</p>
      <div style={{ fontSize: '3rem', fontWeight: 700, color: result.percentage >= 80 ? 'var(--success)' : result.percentage >= 50 ? 'var(--warning)' : 'var(--danger)' }}>
        {result.percentage}%
      </div>
      <p className="text-muted mt-1">{result.score} / {result.total} correct</p>
      {result.percentage >= 80 && <p className="badge badge-warning mt-2">🏆 Badge Earned!</p>}
      <button className="btn btn-primary mt-3" onClick={() => setActive(null)}>Back to Assessments</button>
    </div>
  );

  return (
    <div>
      <h2 className="font-bold mb-3" style={{ fontSize: '1.4rem' }}>Skill Assessments</h2>
      <div className="grid-3">
        {assessments.map(a => {
          const myResult = results.find(r => r.assessment?._id === a._id);
          return (
            <div key={a._id} className="card">
              <div className="flex items-center gap-2 mb-2">
                <div style={{ background: 'rgba(99,102,241,0.15)', borderRadius: 8, padding: '0.5rem' }}>
                  <BookOpen size={20} color="var(--primary)" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">{a.title}</h3>
                  <p className="text-xs text-muted">{a.skillCategory}</p>
                </div>
              </div>
              <p className="text-xs text-muted mb-3">{a.questions?.length || 0} questions</p>
              {myResult ? (
                <div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted">Score</span>
                    <span className={`font-bold ${myResult.percentage >= 80 ? 'text-success' : myResult.percentage >= 50 ? '' : 'text-danger'}`}>
                      {myResult.percentage}%
                    </span>
                  </div>
                  <button className="btn btn-outline mt-2" style={{ width: '100%', justifyContent: 'center', fontSize: '0.8rem' }} onClick={() => startAssessment(a._id)}>
                    Retake
                  </button>
                </div>
              ) : (
                <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: '0.8rem' }} onClick={() => startAssessment(a._id)}>
                  Start Test
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
