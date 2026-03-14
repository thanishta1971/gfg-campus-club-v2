import { useState } from 'react';
import EventCard from '../components/EventCard';
import './Events.css';

const allEvents = [
  { title: 'Winter Hackathon 2025', date: 'Feb 15–16, 2025', description: '36-hour hackathon to build innovative solutions. Form teams of 3-4, choose any tech stack, compete for ₹1 Lakh total prize pool.', type: 'hackathon', seats: 120 },
  { title: 'Web Dev Bootcamp', date: 'Jan 28, 2025', description: '3-day intensive covering HTML/CSS, JavaScript, and React. Build and deploy your first full project by end of Day 3.', type: 'workshop', seats: 60 },
  { title: 'Weekly DSA Challenge #48', date: 'Jan 26, 2025', description: '2-hour competitive programming session. Problems range from easy to hard. Rankings updated on leaderboard.', type: 'contest', seats: 200 },
  { title: 'Open Source Contribution Day', date: 'Feb 3, 2025', description: 'Workshop on how to contribute to open source. Learn Git, PRs, and pick your first issue on a real project.', type: 'workshop', seats: 80 },
  { title: 'Codeforces Practice Round', date: 'Feb 9, 2025', description: 'Practice Codeforces-style round in a club setting. Get editorial discussions after the contest ends.', type: 'contest', seats: 150 },
  { title: 'Spring Hackathon 2025', date: 'Mar 8–9, 2025', description: 'Our second hackathon of the year — focused on AI/ML solutions. Teams of 2-4. Mentors from industry provided.', type: 'hackathon', seats: 100 },
  { title: 'System Design Workshop', date: 'Feb 22, 2025', description: 'How to design scalable systems — HLD, LLD, databases, caching, load balancers. Must for placement prep.', type: 'workshop', seats: 50 },
  { title: 'CP Monthly Grand Prix', date: 'Feb 23, 2025', description: 'Monthly grand coding competition. 3 hours, 8 problems. Top 10 get certificates + swag.', type: 'contest', seats: 250 },
  { title: 'Summer Hackathon 2025', date: 'May 10–11, 2025', description: 'Biggest event of the year. 48 hours, ₹2 Lakh prize pool, industry sponsors, live mentoring sessions.', type: 'hackathon', seats: 200 },
];

const filters = ['All', 'Hackathon', 'Workshop', 'Contest'];

function RegisterModal({ event, onClose }) {
  const [form, setForm] = useState({ name: '', email: '', year: '', rollno: '' });
  const [done, setDone] = useState(false);

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = e => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setDone(true);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        {done ? (
          <div className="modal-success">
            <div className="modal-success-icon">🎉</div>
            <h3>You're registered!</h3>
            <p>Successfully registered for <strong>{event.title}</strong>.</p>
            <p>Check your email for confirmation details.</p>
            <button className="btn btn-primary" onClick={onClose} style={{marginTop:'16px'}}>Done</button>
          </div>
        ) : (
          <>
            <div className="modal-header">
              <p className="section-label">// event registration</p>
              <h2 className="modal-title">{event.title}</h2>
              <p className="modal-date">📅 {event.date} · {event.seats} seats left</p>
            </div>
            <form className="modal-form" onSubmit={submit}>
              <div className="form-group">
                <label>Full Name</label>
                <input name="name" placeholder="Your full name" value={form.name} onChange={handle} required />
              </div>
              <div className="form-group">
                <label>College Email</label>
                <input name="email" type="email" placeholder="you@college.edu" value={form.email} onChange={handle} required />
              </div>
              <div className="modal-form-row">
                <div className="form-group">
                  <label>Year</label>
                  <select name="year" value={form.year} onChange={handle}>
                    <option value="">Select</option>
                    <option>1st Year</option><option>2nd Year</option>
                    <option>3rd Year</option><option>4th Year</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Roll Number</label>
                  <input name="rollno" placeholder="e.g. 21CS101" value={form.rollno} onChange={handle} />
                </div>
              </div>
              <button type="submit" className="btn btn-primary" style={{width:'100%',justifyContent:'center',marginTop:'8px'}}>
                Confirm Registration →
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default function Events() {
  const [active, setActive] = useState('All');
  const [modalEvent, setModalEvent] = useState(null);

  const filtered = allEvents.filter(e =>
    active === 'All' ? true : e.type === active.toLowerCase()
  );

  return (
    <div className="events-page">
      {modalEvent && <RegisterModal event={modalEvent} onClose={() => setModalEvent(null)} />}

      <section className="page-header">
        <div className="container">
          <p className="section-label">// events</p>
          <h1 className="page-header__title">All Events</h1>
          <p className="page-header__sub">Hackathons, workshops, and coding contests — something for every skill level.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="events-filters">
            {filters.map(f => (
              <button
                key={f}
                className={`filter-btn ${active === f ? 'filter-btn--active' : ''}`}
                onClick={() => setActive(f)}
              >
                {f}
                <span className="filter-btn__count">
                  {f === 'All' ? allEvents.length : allEvents.filter(e => e.type === f.toLowerCase()).length}
                </span>
              </button>
            ))}
          </div>

          <div className="events-grid">
            {filtered.map(e => (
              <EventCard key={e.title} {...e} onRegister={() => setModalEvent(e)} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
