import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { fetchQuestions, hasSupabaseConfig } from './supabase.js';
import './styles.css';

const subjects = [
  { name: 'Computer Science', code: 'CS', icon: '⌘', color: 'lavender', topics: 12, questions: 248 },
  { name: 'Data Science & AI', code: 'DA', icon: '✦', color: 'peach', topics: 9, questions: 164 },
  { name: 'Electrical Engineering', code: 'EE', icon: 'ϟ', color: 'mint', topics: 10, questions: 205 },
  { name: 'Mechanical Engineering', code: 'ME', icon: '⚙', color: 'butter', topics: 11, questions: 219 },
  { name: 'Civil Engineering', code: 'CE', icon: '⌂', color: 'blue', topics: 8, questions: 171 },
  { name: 'General Aptitude', code: 'GA', icon: '✎', color: 'rose', topics: 7, questions: 136 },
];

const demoTopics = [
  { title: 'Programming & Data Structures', subtitle: 'Arrays, trees, graphs and algorithms', count: 42, progress: 72, tone: 'orange', icon: '⌘' },
  { title: 'Algorithms', subtitle: 'Complexity, sorting and dynamic programming', count: 36, progress: 58, tone: 'purple', icon: '↗' },
  { title: 'Operating Systems', subtitle: 'Processes, memory and file systems', count: 31, progress: 44, tone: 'green', icon: '▤' },
  { title: 'Database Management', subtitle: 'SQL, relational algebra and indexing', count: 28, progress: 35, tone: 'yellow', icon: '◫' },
  { title: 'Computer Networks', subtitle: 'Protocols, routing and communication', count: 25, progress: 24, tone: 'blue', icon: '⌁' },
];

function App() {
  const [subject, setSubject] = useState(null);
  const [topic, setTopic] = useState(null);
  const [tab, setTab] = useState('PYQs');
  const [search, setSearch] = useState('');
  const [question, setQuestion] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const visibleTopics = useMemo(() => demoTopics.filter((item) => item.title.toLowerCase().includes(search.toLowerCase())), [search]);

  useEffect(() => {
    if (!subject || !topic) return;
    let active = true;
    setLoading(true); setError('');
    fetchQuestions({ subject: subject.code, topic: topic.title, tab }).then((rows) => {
      if (!active) return;
      setQuestions(rows);
      setLoading(false);
    }).catch((err) => { if (active) { setError(err.message); setLoading(false); } });
    return () => { active = false; };
  }, [subject, topic, tab]);

  const openTopic = (item) => { setTopic(item); setQuestion(null); };
  const currentQuestion = question || questions[0] || null;

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark">✦</span><span>GATEly</span></div>
      <div className="profile-card"><div className="avatar">A</div><div><strong>Hi, Ananya!</strong><small>Keep your streak going</small></div><span className="spark">✧</span></div>
      <nav className="side-nav"><button className="active"><span>⌂</span>Question bank</button><button><span>▣</span>My practice</button><button><span>◷</span>Study planner</button><button><span>♧</span>Bookmarks</button></nav>
      <div className="side-tip"><span>☼</span><strong>Little steps,<br/>big results.</strong><small>12 day streak</small></div>
      <div className="sidebar-footer">Made for your GATE journey <span>♥</span></div>
    </aside>

    <main className="main-content">
      <header className="topbar"><div className="breadcrumb"><span>Question bank</span>{subject && <> <b>/</b> <span className={!topic ? 'crumb-current' : ''}>{subject.name}</span></>}{topic && <> <b>/</b> <span className="crumb-current">{topic.title}</span></>}</div><div className="top-actions"><button className="icon-btn">⌕</button><button className="notification">♢<i></i></button><div className="mini-avatar">A</div></div></header>

      {!subject && <SubjectScreen onSelect={setSubject} />}
      {subject && !topic && <TopicScreen subject={subject} onBack={() => setSubject(null)} topics={visibleTopics} search={search} setSearch={setSearch} tab={tab} setTab={setTab} onSelect={openTopic} />}
      {subject && topic && <QuestionScreen subject={subject} topic={topic} onBack={() => setTopic(null)} question={currentQuestion} loading={loading} error={error} realData={hasSupabaseConfig() && questions.length > 0} onPrev={() => {}} onNext={() => {}} />}
    </main>
    <nav className="bottom-nav"><button className="active"><span>⌂</span>Home</button><button><span>▣</span>Practice</button><button className="center-action">+</button><button><span>◷</span>Planner</button><button><span>♧</span>Saved</button></nav>
  </div>;
}

function SubjectScreen({ onSelect }) { return <section className="content-wrap subject-view"><div className="welcome-row"><div><p className="eyebrow">YOUR STUDY SPACE <span>✦</span></p><h1>Choose your path<span className="orange">.</span></h1><p className="muted">Pick a subject and start making progress today.</p></div><div className="mascot">☻<span>✦</span></div></div><div className="study-banner"><div className="banner-icon">◒</div><div><strong>Ready for a focused session?</strong><p>Small, consistent practice adds up.</p></div><span className="banner-arrow">→</span></div><div className="section-heading"><div><h2>GATE subjects</h2><p>What would you like to explore?</p></div><span className="count-pill">6 subjects</span></div><div className="subject-grid">{subjects.map((item) => <button key={item.code} className={`subject-card ${item.color}`} onClick={() => onSelect(item)}><div className="subject-icon">{item.icon}</div><div className="subject-copy"><span className="subject-code">GATE {item.code}</span><h3>{item.name}</h3><small>{item.topics} topics <i>·</i> {item.questions} questions</small></div><span className="card-arrow">↗</span></button>)}</div></section>; }

function TopicScreen({ subject, onBack, topics, search, setSearch, tab, setTab, onSelect }) { return <section className="content-wrap"><button className="back-link" onClick={onBack}>← All subjects</button><div className="page-title-row"><div><div className="subject-label"><span className="tiny-subject-icon">{subject.icon}</span> GATE {subject.code}</div><h1>{subject.name}<span className="orange">.</span></h1><p className="muted">Choose a topic to begin your practice session.</p></div><div className="progress-ring"><b>38%</b><small>overall</small></div></div><div className="topic-toolbar"><div className="tabs">{['PYQs', 'Practice'].map((name) => <button key={name} className={tab === name ? 'selected' : ''} onClick={() => setTab(name)}>{name}<span>{name === 'PYQs' ? '162' : '86'}</span></button>)}</div><label className="search-box"><span>⌕</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search topics" /></label></div><div className="topic-heading"><div><h2>Topic-wise questions</h2><p>Build confidence one concept at a time.</p></div><button className="filter-btn">☷ Filter</button></div>{topics.length ? <div className="topic-list">{topics.map((item, index) => <button className="topic-card" key={item.title} onClick={() => onSelect(item)}><span className={`topic-icon ${item.tone}`}>{item.icon}</span><span className="topic-details"><strong>{item.title}</strong><small>{item.subtitle}</small><span className="progress-bar"><i style={{ width: `${item.progress}%` }}></i></span></span><span className="topic-meta"><b>{item.count}</b><small>questions</small></span><span className="card-arrow">→</span></button>)}</div> : <EmptyState text="No topics match your search." />}</section>; }

function QuestionScreen({ subject, topic, onBack, question, loading, error, realData, onPrev, onNext }) { return <section className="content-wrap question-view"><button className="back-link" onClick={onBack}>← Back to {subject.name}</button><div className="question-heading"><div><div className="subject-label"><span className="tiny-subject-icon">{topic.icon}</span> {topic.title}</div><h1>Practice question<span className="orange">.</span></h1></div><div className="question-count">Question <b>01</b> <span>/ 42</span></div></div>{loading ? <EmptyState text="Loading questions from your question bank…" /> : error ? <EmptyState text={error} error /> : <><article className="question-card"><div className="question-meta"><span>{question?.year || 'Question'}</span><span>{question?.marks || 'Practice'}</span><span>{question?.type || 'Question'}</span>{realData && <span className="live-data">● Live data</span>}</div><h2>{question?.text || 'No questions are available for this topic yet.'}</h2>{question?.options && <div className="options">{question.options.map((option, index) => <button key={option} className={index === question.answer ? 'correct' : ''}><span>{String.fromCharCode(65 + index)}</span>{option}{index === question.answer && <em>Correct answer</em>}</button>)}</div>}<div className="hint-row"><span>✦</span><p>Take your time — understanding the approach matters more than speed.</p></div></article><div className="question-actions"><button className="secondary-btn" onClick={onPrev}>← Previous</button><button className="primary-btn" onClick={onNext}>Next question <span>→</span></button></div></>}</section>; }

function EmptyState({ text, error }) { return <div className={`empty-state ${error ? 'is-error' : ''}`}><span>{error ? '!' : '✦'}</span><strong>{error ? 'Something went wrong' : 'Nothing here yet'}</strong><p>{text}</p></div>; }

createRoot(document.getElementById('root')).render(<App />);
