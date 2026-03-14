import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <div className="footer__logo">
            <span style={{color: 'var(--green)'}}>{'<'}</span>GfG Club<span style={{color: 'var(--green)'}}>{'/>'}</span>
          </div>
          <p className="footer__tagline">Code. Build. Grow.</p>
          <p className="footer__desc">The official GeeksforGeeks campus club — building the next generation of problem-solvers.</p>
        </div>

        <div className="footer__nav">
          <h4>Pages</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/events">Events</Link>
          <Link to="/team">Team</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer__nav">
          <h4>Features</h4>
          <Link to="/leaderboard">🏆 Leaderboard</Link>
          <Link to="/resources">📚 Resources</Link>
          <Link to="/ai-tutor">🤖 AI DSA Tutor</Link>
          <span>Workshops</span>
          <span>Hackathons</span>
        </div>

        <div className="footer__social">
          <h4>Connect</h4>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://discord.com" target="_blank" rel="noreferrer">Discord</a>
          <a href="mailto:gfgclub@college.edu">Email Us</a>
        </div>
      </div>

      <div className="footer__bottom container">
        <span>© 2025 GfG Campus Club — RIT. All rights reserved.</span>
        <span className="footer__credit">Built with <span style={{color:'var(--green)'}}>♥</span> by club members</span>
      </div>
    </footer>
  );
}
