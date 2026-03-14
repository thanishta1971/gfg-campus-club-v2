import { useState } from 'react';
import './Leaderboard.css';

const allMembers = [
  { rank: 1,  name: 'Karthik Rajan',   dept: 'CSE · 4th Year', points: 2850, events: 18, contests: 24, badge: '👑', level: 'Legend' },
  { rank: 2,  name: 'Arjun Sharma',    dept: 'CSE · 4th Year', points: 2640, events: 16, contests: 20, badge: '🥇', level: 'Expert' },
  { rank: 3,  name: 'Priya Nair',      dept: 'IT · 3rd Year',  points: 2410, events: 15, contests: 18, badge: '🥈', level: 'Expert' },
  { rank: 4,  name: 'Rahul Kumar',     dept: 'CSE · 4th Year', points: 2190, events: 14, contests: 15, badge: '🥉', level: 'Advanced' },
  { rank: 5,  name: 'Vikas Singh',     dept: 'CSE · 3rd Year', points: 1980, events: 13, contests: 14, badge: '⭐', level: 'Advanced' },
  { rank: 6,  name: 'Sneha Patel',     dept: 'ECE · 3rd Year', points: 1750, events: 12, contests: 11, badge: '⭐', level: 'Advanced' },
  { rank: 7,  name: 'Ananya Iyer',     dept: 'IT · 2nd Year',  points: 1520, events: 10, contests: 9,  badge: '🔥', level: 'Intermediate' },
  { rank: 8,  name: 'Divya Menon',     dept: 'MCA · 1st Year', points: 1340, events: 9,  contests: 8,  badge: '🔥', level: 'Intermediate' },
  { rank: 9,  name: 'Arun Krishnan',   dept: 'CSE · 2nd Year', points: 1180, events: 8,  contests: 10, badge: '🔥', level: 'Intermediate' },
  { rank: 10, name: 'Meera Subramani', dept: 'IT · 2nd Year',  points: 980,  events: 7,  contests: 7,  badge: '💡', level: 'Beginner' },
  { rank: 11, name: 'Siddharth Nair',  dept: 'CSE · 1st Year', points: 820,  events: 6,  contests: 6,  badge: '💡', level: 'Beginner' },
  { rank: 12, name: 'Lakshmi Priya',   dept: 'ECE · 2nd Year', points: 670,  events: 5,  contests: 5,  badge: '💡', level: 'Beginner' },
];

const levelColors = {
  Legend:       { bg: 'rgba(255,204,68,0.12)', color: '#ffcc44', border: 'rgba(255,204,68,0.3)' },
  Expert:       { bg: 'rgba(43,188,138,0.12)', color: '#2bbc8a', border: 'rgba(43,188,138,0.3)' },
  Advanced:     { bg: 'rgba(99,102,241,0.12)', color: '#818cf8', border: 'rgba(99,102,241,0.3)' },
  Intermediate: { bg: 'rgba(251,146,60,0.12)', color: '#fb923c', border: 'rgba(251,146,60,0.3)' },
  Beginner:     { bg: 'rgba(148,163,184,0.12)', color: '#94a3b8', border: 'rgba(148,163,184,0.3)' },
};

const filters = ['All', 'Legend', 'Expert', 'Advanced', 'Intermediate', 'Beginner'];

export default function Leaderboard() {
  const [filter, setFilter] = useState('All');
  const [sort, setSort] = useState('points');

  const filtered = allMembers
    .filter(m => filter === 'All' || m.level === filter)
    .sort((a, b) => b[sort] - a[sort]);

  const top3 = allMembers.slice(0, 3);

  return (
    <div className="lb-page">
      <section className="page-header">
        <div className="container">
          <p className="section-label">// leaderboard</p>
          <h1 className="page-header__title">Top Coders 🏆</h1>
          <p className="page-header__sub">Rankings based on events attended, contests won, and contributions to the club.</p>
        </div>
      </section>

      {/* TOP 3 PODIUM */}
      <section className="section lb-podium-section">
        <div className="container">
          <p className="section-label">// this month's top 3</p>
          <div className="lb-podium">
            {/* 2nd place */}
            <div className="podium-card podium-2">
              <div className="podium-badge">🥈</div>
              <div className="podium-avatar" style={{background:'rgba(43,188,138,0.15)',border:'2px solid #2bbc8a',color:'#2bbc8a'}}>
                {top3[1].name.split(' ').map(n=>n[0]).join('')}
              </div>
              <div className="podium-name">{top3[1].name}</div>
              <div className="podium-dept">{top3[1].dept}</div>
              <div className="podium-pts">{top3[1].points.toLocaleString()} pts</div>
              <div className="podium-block podium-block-2">2nd</div>
            </div>
            {/* 1st place */}
            <div className="podium-card podium-1">
              <div className="podium-crown">👑</div>
              <div className="podium-avatar podium-avatar-1" style={{background:'rgba(255,204,68,0.15)',border:'2px solid #ffcc44',color:'#ffcc44'}}>
                {top3[0].name.split(' ').map(n=>n[0]).join('')}
              </div>
              <div className="podium-name">{top3[0].name}</div>
              <div className="podium-dept">{top3[0].dept}</div>
              <div className="podium-pts">{top3[0].points.toLocaleString()} pts</div>
              <div className="podium-block podium-block-1">1st</div>
            </div>
            {/* 3rd place */}
            <div className="podium-card podium-3">
              <div className="podium-badge">🥉</div>
              <div className="podium-avatar" style={{background:'rgba(255,140,66,0.15)',border:'2px solid #ff8c42',color:'#ff8c42'}}>
                {top3[2].name.split(' ').map(n=>n[0]).join('')}
              </div>
              <div className="podium-name">{top3[2].name}</div>
              <div className="podium-dept">{top3[2].dept}</div>
              <div className="podium-pts">{top3[2].points.toLocaleString()} pts</div>
              <div className="podium-block podium-block-3">3rd</div>
            </div>
          </div>
        </div>
      </section>

      {/* FULL TABLE */}
      <section className="section">
        <div className="container">
          <div className="lb-controls">
            <div className="lb-filters">
              {filters.map(f => (
                <button key={f} className={`filter-btn ${filter===f?'filter-btn--active':''}`} onClick={()=>setFilter(f)}>{f}</button>
              ))}
            </div>
            <div className="lb-sort">
              <span className="lb-sort-label">Sort by:</span>
              {['points','events','contests'].map(s => (
                <button key={s} className={`sort-btn ${sort===s?'sort-btn--active':''}`} onClick={()=>setSort(s)}>
                  {s.charAt(0).toUpperCase()+s.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="lb-table-wrap">
            <table className="lb-table">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Member</th>
                  <th>Level</th>
                  <th>Points</th>
                  <th>Events</th>
                  <th>Contests</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((m, i) => {
                  const lc = levelColors[m.level];
                  return (
                    <tr key={m.name} className={`lb-row ${i < 3 && filter==='All' ? 'lb-row--top' : ''}`}>
                      <td className="lb-rank">
                        <span className="rank-num">{m.rank}</span>
                      </td>
                      <td className="lb-member">
                        <div className="lb-avatar">{m.name.split(' ').map(n=>n[0]).join('')}</div>
                        <div>
                          <div className="lb-name">{m.badge} {m.name}</div>
                          <div className="lb-dept">{m.dept}</div>
                        </div>
                      </td>
                      <td>
                        <span className="level-tag" style={{background: lc.bg, color: lc.color, border: `1px solid ${lc.border}`}}>
                          {m.level}
                        </span>
                      </td>
                      <td className="lb-pts">{m.points.toLocaleString()}</td>
                      <td className="lb-num">{m.events}</td>
                      <td className="lb-num">{m.contests}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* HOW POINTS WORK */}
          <div className="points-info">
            <p className="section-label">// how points work</p>
            <div className="points-grid">
              <div className="points-card"><span className="points-icon">🏆</span><div><strong>Hackathon Win</strong><p>500 pts</p></div></div>
              <div className="points-card"><span className="points-icon">🛠</span><div><strong>Workshop Attended</strong><p>100 pts</p></div></div>
              <div className="points-card"><span className="points-icon">💻</span><div><strong>Contest Participated</strong><p>150 pts</p></div></div>
              <div className="points-card"><span className="points-icon">✍️</span><div><strong>Blog Post Written</strong><p>200 pts</p></div></div>
              <div className="points-card"><span className="points-icon">🤝</span><div><strong>Referral</strong><p>50 pts</p></div></div>
              <div className="points-card"><span className="points-icon">⭐</span><div><strong>Top Performer</strong><p>300 pts</p></div></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
