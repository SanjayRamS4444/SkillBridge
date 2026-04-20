import { useEffect, useState } from 'react';
import { assessmentAPI } from '../../services/api';
import toast from 'react-hot-toast';
import { Plus, Trash2, X } from 'lucide-react';

const emptyQ = { question: '', options: ['', '', '', ''], correct: 0 };

export default function MentorAssessments() {
  const [assessments, setAssessments] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', skillCategory: '', questions: [{ ...emptyQ }] });

  useEffect(() => {
    assessmentAPI.getAll().then(res => setAssessments(res.data));
  }, []);

  const addQuestion = () => setForm(f => ({ ...f, questions: [...f.questions, { ...emptyQ, options: ['', '', '', ''] }] }));
  const removeQuestion = (i) => setForm(f => ({ ...f, questions: f.questions.filter((_, idx) => idx !== i) }));

  const updateQ = (i, field, val) => setForm(f => {
    const qs = [...f.questions];
    qs[i] = { ...qs[i], [field]: val };
    return { ...f, questions: qs };
  });

  const updateOption = (qi, oi, val) => setForm(f => {
    const qs = [...f.questions];
    const opts = [...qs[qi].options];
    opts[oi] = val;
    qs[qi] = { ...qs[qi], options: opts };
    return { ...f, questions: qs };
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await assessmentAPI.create(form);
      setAssessments(prev => [res.data, ...prev]);
      setShowForm(false);
      setForm({ title: '', skillCategory: '', questions: [{ ...emptyQ }] });
      toast.success('Assessment created!');
    } catch {
      toast.error('Failed to create');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <h2 className="font-bold" style={{ fontSize: '1.4rem' }}>Assessments</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}><Plus size={16} /> Create</button>
      </div>

      {showForm && (
        <div className="card mb-3">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-semibold">New Assessment</h3>
            <button className="nav-icon-btn" onClick={() => setShowForm(false)}><X size={16} /></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="grid-2 gap-2 mb-3">
              <div><label className="label">Title</label><input className="input" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required /></div>
              <div><label className="label">Skill Category</label><input className="input" placeholder="JavaScript, Python..." value={form.skillCategory} onChange={e => setForm({ ...form, skillCategory: e.target.value })} required /></div>
            </div>
            {form.questions.map((q, i) => (
              <div key={i} className="card mb-2" style={{ background: 'var(--bg3)' }}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold">Q{i + 1}</span>
                  {form.questions.length > 1 && <button type="button" onClick={() => removeQuestion(i)} className="btn btn-danger" style={{ padding: '0.2rem 0.5rem' }}><Trash2 size={12} /></button>}
                </div>
                <input className="input mb-2" placeholder="Question text" value={q.question} onChange={e => updateQ(i, 'question', e.target.value)} required />
                {q.options.map((opt, j) => (
                  <div key={j} className="flex items-center gap-2 mb-1">
                    <input type="radio" name={`correct-${i}`} checked={q.correct === j} onChange={() => updateQ(i, 'correct', j)} />
                    <input className="input" placeholder={`Option ${j + 1}`} value={opt} onChange={e => updateOption(i, j, e.target.value)} required />
                  </div>
                ))}
                <p className="text-xs text-muted mt-1">Select the radio button for the correct answer</p>
              </div>
            ))}
            <div className="flex gap-2 mt-2">
              <button type="button" className="btn btn-secondary" onClick={addQuestion}><Plus size={14} /> Add Question</button>
              <button type="submit" className="btn btn-primary">Create Assessment</button>
            </div>
          </form>
        </div>
      )}

      <div className="grid-3">
        {assessments.map(a => (
          <div key={a._id} className="card">
            <h3 className="font-semibold mb-1">{a.title}</h3>
            <span className="badge badge-primary mb-2">{a.skillCategory}</span>
            <p className="text-sm text-muted">{a.questions?.length || 0} questions</p>
          </div>
        ))}
      </div>
    </div>
  );
}
