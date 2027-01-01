import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CountdownTimer from '../components/CountdownTimer';
import EventCard from '../components/EventCard';
import './Home.css';

const upcomingEvents = [
  {
    title: 'Winter Hackathon 2025',
    date: 'Feb 15–16, 2025',
    description: '36-hour hackathon to build innovative solutions. Form teams of 3-4 and compete for prizes worth ₹1 Lakh.',
    type: 'hackathon',
    seats: 120,
  },
  {
    title: 'React.js Fundamentals Workshop',
    date: 'Jan 28, 2025',
    description: 'Hands-on workshop covering React hooks, state management, and building real-world SPAs from scratch.',
    type: 'workshop',
    seats: 60,
  },
  {
    title: 'Weekly DSA Challenge',
    date: 'Every Sunday',
    description: 'Weekly competitive programming contest on LeetCode-style problems. Sharpen your algorithm skills.',
    type: 'contest',
    seats: 200,
  },
];

const blogPosts = [
  { title: 'How We Won the Inter-College Hackathon 2024', excerpt: 'Our team of 4 shares the strategy, tech stack choices, and lessons learned from building a real-time disaster response platform in 36 hours.', tag: '🏆 Story', tagClass: 'tag-red', date: 'Dec 20, 2024', author: 'Arjun Sharma', read: '5 min read' },
  { title: 'Top 10 DSA Topics Every CSE Student Must Know', excerpt: 'From arrays to dynamic programming — here are the 10 must-master topics that appear in 80% of placement interviews at top companies.', tag: '📚 Guide', tagClass: 'tag-green', date: 'Dec 10, 2024', author: 'Karthik Rajan', read: '8 min read' },
  { title: 'Getting Started with Open Source Contributions', excerpt: 'Step-by-step guide to making your first GitHub pull request, finding beginner-friendly issues, and building a portfolio that impresses recruiters.', tag: '🌐 Tutorial', tagClass: 'tag-yellow', date: 'Nov 28, 2024', author: 'Priya Nair', read: '6 min read' },
];

const stats = [
  { num: '500+', label: 'Active Members' },
  { num: '48+', label: 'Events Held' },
  { num: '₹5L+', label: 'Prize Pool' },
  { num: '120+', label: 'Placed Students' },
];

export default function Home() {
  const navigate = useNavigate();
  const hackathonDate = '2025-02-15T09:00:00';

  // Feature 1: Blog upvote/downvote — persisted in localStorage
  const [votes, setVotes] = useState(() => {
    try {
      const saved = localStorage.getItem('gfg_blog_votes');
      return saved ? JSON.parse(saved) : blogPosts.map(() => ({ up: 0, down: 0, voted: null }));
    } catch {
      return blogPosts.map(() => ({ up: 0, down: 0, voted: null }));
    }
  });

  const handleVote = (idx, type) => {
    setVotes(prev => {
      const next = prev.map((v, i) => {
        if (i !== idx) return v;
        if (v.voted === type) {
          // undo vote
          return { ...v, [type]: v[type] - 1, voted: null };
        }
        const undoOther = v.voted ? { [v.voted]: v[v.voted] - 1 } : {};
        return { ...v, ...undoOther, [type]: v[type] + 1, voted: type };
      });
      try { localStorage.setItem('gfg_blog_votes', JSON.stringify(next)); } catch {}
      return next;
    });
  };

  return (
    <div className="home">
      {/* HERO */}
      <section className="hero">
        <div className="hero__grid-bg"></div>
        <div className="container hero__content">
          <div className="hero__eyebrow">
            <span className="hero__badge">🎓 Official GfG Campus Club</span>
          </div>
          <h1 className="hero__title">
            <span className="hero__title-line">Build. Ship.</span>
            <span className="hero__title-line hero__title-accent">Repeat.</span>
          </h1>
          <p className="hero__sub">
            Join Chennai's most active coding community. We host hackathons, workshops, and
            coding contests to transform students into industry-ready engineers.
          </p>
          <div className="hero__actions">
            <Link to="/events" className="btn btn-primary">Explore Events →</Link>
            <Link to="/about" className="btn btn-outline">Learn More</Link>
            <Link to="/ai-tutor" className="btn btn-outline hero__ai-btn">🤖 AI DSA Tutor</Link>
          </div>

          <div className="hero__stats">
            {stats.map(s => (
              <div key={s.label} className="hero__stat">
                <span className="hero__stat-num">{s.num}</span>
                <span className="hero__stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COUNTDOWN */}
      <section className="section countdown-section">
        <div className="container countdown-wrap">
          <div>
            <p className="section-label">// next event</p>
            <h2 className="section-title">Winter Hackathon<br />is Coming 🔥</h2>
            <p className="section-sub">
              Register your team now and compete for exciting prizes.
              Limited seats — don't miss out!
            </p>
            <Link to="/events" className="btn btn-primary" style={{marginTop: '24px'}}>
              Register Team →
            </Link>
          </div>
          <CountdownTimer targetDate={hackathonDate} eventName="Winter Hackathon 2025" />
        </div>
      </section>

      {/* UPCOMING EVENTS */}
      <section className="section">
        <div className="container">
          <p className="section-label">// upcoming events</p>
          <div className="home-events__header">
            <h2 className="section-title">What's Coming Up</h2>
            <Link to="/events" className="btn btn-outline">View All →</Link>
          </div>
          <div className="home-events__grid">
            {upcomingEvents.map(e => (
              <EventCard key={e.title} {...e} onRegister={() => navigate('/events')} />
            ))}
          </div>
        </div>
      </section>

      {/* BLOG / UPDATES */}
      <section className="section" style={{background:'var(--bg-2)',borderTop:'1px solid var(--border)'}}>
        <div className="container">
          <p className="section-label">// latest updates</p>
          <div className="home-events__header">
            <h2 className="section-title">Club Blog & News</h2>
          </div>
          <div className="blog-grid">
            {blogPosts.map((post, idx) => (
              <div key={post.title} className="blog-card">
                <div className="blog-card__top">
                  <span className={`tag ${post.tagClass}`}>{post.tag}</span>
                  <span className="blog-card__date">{post.date}</span>
                </div>
                <h3 className="blog-card__title">{post.title}</h3>
                <p className="blog-card__excerpt">{post.excerpt}</p>
                <div className="blog-card__footer">
                  <div className="blog-card__author">
                    <div className="blog-author-avatar">{post.author[0]}</div>
                    <span>{post.author}</span>
                  </div>
                  <span className="blog-card__read">{post.read}</span>
                </div>
                {/* Feature 1: Upvote / Downvote */}
                <div className="blog-votes">
                  <button
                    className={`vote-btn vote-btn--up ${votes[idx]?.voted === 'up' ? 'vote-btn--active' : ''}`}
                    onClick={() => handleVote(idx, 'up')}
                    title="Upvote"
                  >
                    ▲ <span>{votes[idx]?.up || 0}</span>
                  </button>
                  <span className="vote-divider">|</span>
                  <button
                    className={`vote-btn vote-btn--down ${votes[idx]?.voted === 'down' ? 'vote-btn--active' : ''}`}
                    onClick={() => handleVote(idx, 'down')}
                    title="Downvote"
                  >
                    ▼ <span>{votes[idx]?.down || 0}</span>
                  </button>
                  {votes[idx]?.voted && (
                    <span className="vote-thanks">Thanks for voting!</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="cta-band">
        <div className="container cta-band__inner">
          <div>
            <h2 className="cta-band__title">Ready to level up?</h2>
            <p className="cta-band__sub">Join 500+ students already building their future.</p>
          </div>
          <Link to="/contact" className="btn btn-primary">Join the Club →</Link>
        </div>
      </section>
    </div>
  );
}
