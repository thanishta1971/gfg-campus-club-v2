import { useState } from 'react';
import './Resources.css';

const paths = [
  {
    id: 'dsa',
    icon: '⚡',
    title: 'DSA Roadmap',
    desc: 'From arrays to advanced graphs — the complete placement prep path.',
    color: 'green',
    steps: [
      { level: 'Week 1–2', topic: 'Arrays & Strings', resources: ['GfG Arrays', 'LeetCode Easy', 'Striver Sheet'] },
      { level: 'Week 3–4', topic: 'Linked Lists & Stacks', resources: ['GfG LinkedList', 'NeetCode 150'] },
      { level: 'Week 5–6', topic: 'Trees & BST', resources: ['GfG Trees', 'LeetCode Medium'] },
      { level: 'Week 7–8', topic: 'Graphs & BFS/DFS', resources: ['Striver Graph Series', 'CSES Graph'] },
      { level: 'Week 9–10', topic: 'Dynamic Programming', resources: ['Aditya Verma DP', 'AtCoder DP'] },
      { level: 'Week 11–12', topic: 'Greedy & Backtracking', resources: ['GfG Practice', 'Codeforces'] },
    ]
  },
  {
    id: 'webdev',
    icon: '🌐',
    title: 'Web Dev Path',
    desc: 'HTML to full-stack in 3 months. Build real projects at each stage.',
    color: 'blue',
    steps: [
      { level: 'Month 1', topic: 'HTML, CSS, JavaScript', resources: ['The Odin Project', 'freeCodeCamp', 'MDN Docs'] },
      { level: 'Month 2', topic: 'React.js & Tailwind', resources: ['React Docs', 'Scrimba React', 'Build projects'] },
      { level: 'Month 3', topic: 'Node.js, Express, MongoDB', resources: ['Node.js Docs', 'The Odin Project Backend'] },
    ]
  },
  {
    id: 'ml',
    icon: '🤖',
    title: 'ML / AI Path',
    desc: 'Python to production-ready ML models and Kaggle competitions.',
    color: 'purple',
    steps: [
      { level: 'Month 1', topic: 'Python & Math Basics', resources: ['Python.org', '3Blue1Brown Linear Algebra', 'Khan Academy'] },
      { level: 'Month 2', topic: 'Sklearn & Pandas', resources: ['Kaggle Learn', 'Hands-On ML Book', 'fast.ai'] },
      { level: 'Month 3', topic: 'Deep Learning & PyTorch', resources: ['PyTorch Docs', 'fast.ai DL course', 'Papers With Code'] },
    ]
  },
];

const links = [
  { cat: 'Practice', icon: '💻', items: [
    { name: 'GeeksforGeeks', url: 'https://geeksforgeeks.org', desc: 'Articles, problems, interview prep' },
    { name: 'LeetCode', url: 'https://leetcode.com', desc: '2000+ problems, company-wise lists' },
    { name: 'Codeforces', url: 'https://codeforces.com', desc: 'Competitive programming contests' },
    { name: 'HackerRank', url: 'https://hackerrank.com', desc: 'Skill certifications + challenges' },
  ]},
  { cat: 'Learn', icon: '📚', items: [
    { name: 'freeCodeCamp', url: 'https://freecodecamp.org', desc: 'Free full-stack curriculum' },
    { name: 'The Odin Project', url: 'https://theodinproject.com', desc: 'Open source web dev path' },
    { name: 'Kaggle Learn', url: 'https://kaggle.com/learn', desc: 'Free ML/DS mini-courses' },
    { name: 'CS50 Harvard', url: 'https://cs50.harvard.edu', desc: 'Best intro to CS, free' },
  ]},
  { cat: 'YouTube', icon: '▶️', items: [
    { name: 'Striver (TakeUTforward)', url: 'https://youtube.com', desc: 'Best DSA series in Hindi/English' },
    { name: 'Traversy Media', url: 'https://youtube.com', desc: 'Web dev crash courses' },
    { name: 'Aditya Verma', url: 'https://youtube.com', desc: 'DP, Stack, Recursion master' },
    { name: 'Fireship', url: 'https://youtube.com', desc: 'Quick tech explainers' },
  ]},
  { cat: 'Sheets & Lists', icon: '📋', items: [
    { name: 'Striver SDE Sheet', url: 'https://takeuforward.org', desc: '191 must-do DSA problems' },
    { name: 'NeetCode 150', url: 'https://neetcode.io', desc: 'Curated 150 LeetCode problems' },
    { name: 'Love Babbar DSA Sheet', url: 'https://github.com', desc: '450 questions for placement' },
    { name: 'Blind 75', url: 'https://leetcode.com', desc: '75 essential LeetCode problems' },
  ]},
];

export default function Resources() {
  const [activePath, setActivePath] = useState('dsa');
  const current = paths.find(p => p.id === activePath);

  return (
    <div className="res-page">
      <section className="page-header">
        <div className="container">
          <p className="section-label">// resources</p>
          <h1 className="page-header__title">Learning Hub 📚</h1>
          <p className="page-header__sub">Curated roadmaps, practice links, and everything you need to crack placements and build real projects.</p>
        </div>
      </section>

      {/* ROADMAPS */}
      <section className="section">
        <div className="container">
          <p className="section-label">// learning paths</p>
          <h2 className="section-title" style={{marginBottom: '28px'}}>Choose Your Path</h2>
          <div className="path-tabs">
            {paths.map(p => (
              <button key={p.id} className={`path-tab ${activePath===p.id?'path-tab--active':''}`} onClick={() => setActivePath(p.id)}>
                <span>{p.icon}</span> {p.title}
              </button>
            ))}
          </div>

          <div className="path-content">
            <div className="path-header">
              <div className="path-icon">{current.icon}</div>
              <div>
                <h3 className="path-title">{current.title}</h3>
                <p className="path-desc">{current.desc}</p>
              </div>
            </div>
            <div className="path-steps">
              {current.steps.map((s, i) => (
                <div key={i} className="path-step">
                  <div className="path-step-left">
                    <div className="step-num">{i+1}</div>
                    {i < current.steps.length-1 && <div className="step-line"></div>}
                  </div>
                  <div className="step-body">
                    <div className="step-level">{s.level}</div>
                    <div className="step-topic">{s.topic}</div>
                    <div className="step-resources">
                      {s.resources.map(r => (
                        <span key={r} className="step-resource">{r}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CURATED LINKS */}
      <section className="section" style={{background:'var(--bg-2)',borderTop:'1px solid var(--border)',borderBottom:'1px solid var(--border)'}}>
        <div className="container">
          <p className="section-label">// curated links</p>
          <h2 className="section-title" style={{marginBottom:'36px'}}>Best Resources Online</h2>
          <div className="links-grid">
            {links.map(cat => (
              <div key={cat.cat} className="link-cat">
                <h3 className="link-cat-title">{cat.icon} {cat.cat}</h3>
                <div className="link-items">
                  {cat.items.map(item => (
                    <a key={item.name} href={item.url} target="_blank" rel="noreferrer" className="link-item">
                      <div className="link-item-name">{item.name} →</div>
                      <div className="link-item-desc">{item.desc}</div>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
