import './Team.css';

const teamMembers = [
  { name: 'Arjun', role: 'President', dept: 'CSE · 4th Year', initials: 'AS', color: '#2bbc8a', bio: 'Full-stack dev, competitive programmer, GSoC 2024 contributor.' },
  { name: 'subu', role: 'Vice President', dept: 'IT · 3rd Year', initials: 'PN', color: '#a8ff78', bio: 'ML enthusiast. Intern at Google. Loves teaching DSA.' },
  { name: 'Yoha', role: 'Technical Lead', dept: 'CSE · 4th Year', initials: 'RK', color: '#ffcc44', bio: 'Backend engineer. Built 3 full-stack products. Open source contributor.' },
  { name: 'Thaimalar', role: 'Events Coordinator', dept: 'ECE · 3rd Year', initials: 'SP', color: '#ff8c42', bio: 'Organizes hackathons and workshops. Placement cell coordinator.' },
  { name: 'Theeju', role: 'DSA Lead', dept: 'CSE · 4th Year', initials: 'KR', color: '#c084fc', bio: 'Codeforces Expert. Solved 1000+ problems. Loves graph theory.' },
  { name: 'Thanishta', role: 'Design Lead', dept: 'IT · 2nd Year', initials: 'AI', color: '#67e8f9', bio: 'UI/UX designer and front-end developer. Figma wizard.' },
  { name: 'tamilarasi', role: 'ML/AI Lead', dept: 'CSE · 3rd Year', initials: 'VS', color: '#f87171', bio: 'Kaggle competitor. Research paper published. PyTorch expert.' },
  { name: 'vini', role: 'Outreach Manager', dept: 'MCA · 1st Year', initials: 'DM', color: '#34d399', bio: 'Manages industry connections, alumni network, and sponsorships.' },
];

export default function Team() {
  return (
    <div className="team-page">
      <section className="page-header">
        <div className="container">
          <p className="section-label">// the team</p>
          <h1 className="page-header__title">Meet the Crew</h1>
          <p className="page-header__sub">Driven students who give up weekends to make your weekends productive.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="team-grid">
            {teamMembers.map(m => (
              <div key={m.name} className="member-card">
                <div className="member-avatar" style={{ '--avatar-color': m.color }}>
                  {m.initials}
                </div>
                <div className="member-info">
                  <h3 className="member-name">{m.name}</h3>
                  <p className="member-role">{m.role}</p>
                  <p className="member-dept">{m.dept}</p>
                  <p className="member-bio">{m.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JOIN TEAM */}
      <section className="section join-team-cta">
        <div className="container join-team-cta__inner">
          <div className="join-team-cta__icon">🚀</div>
          <h2 className="section-title">Want to join the core team?</h2>
          <p className="section-sub">We recruit every semester. No experience needed — just passion and consistency.</p>
          <a href="/contact" className="btn btn-primary" style={{marginTop: '24px'}}>
            Apply Now →
          </a>
        </div>
      </section>
    </div>
  );
}
