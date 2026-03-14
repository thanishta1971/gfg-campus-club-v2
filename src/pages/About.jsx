import './About.css';

const skills = [
  { icon: '⚡', title: 'Data Structures & Algorithms', desc: 'Master arrays, trees, graphs, DP and crack FAANG interviews.' },
  { icon: '🌐', title: 'Full Stack Development', desc: 'Build end-to-end web apps with modern frameworks like React & Node.' },
  { icon: '☁️', title: 'Cloud & DevOps', desc: 'Deploy on AWS, GCP. Docker, CI/CD pipelines, system design.' },
  { icon: '🤖', title: 'Machine Learning', desc: 'Hands-on with Python, TensorFlow, real datasets and ML projects.' },
  { icon: '🔐', title: 'Cybersecurity', desc: 'CTF competitions, ethical hacking fundamentals and secure coding.' },
  { icon: '📱', title: 'Mobile Development', desc: 'Android & React Native — build and ship your first mobile app.' },
];

const milestones = [
  { year: '2019', title: 'Club Founded', desc: 'Started by 5 students with a single weekly session.' },
  { year: '2020', title: '1st Hackathon', desc: 'Hosted our first 24-hour hackathon with 80 participants.' },
  { year: '2022', title: '300 Members', desc: 'Crossed 300 active members and won Best Campus Club award.' },
  { year: '2024', title: '500+ Community', desc: '500+ members, ₹5L+ prizes given out, 120 placed students.' },
];

export default function About() {
  return (
    <div className="about">
      {/* PAGE HEADER */}
      <section className="page-header">
        <div className="container">
          <p className="section-label">// about us</p>
          <h1 className="page-header__title">We Build Builders</h1>
          <p className="page-header__sub">
            GfG Campus Club is more than a club — it's a launchpad for engineers, founders, and innovators.
          </p>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="section">
        <div className="container about-split">
          <div className="about-split__text">
            <p className="section-label">// what we do</p>
            <h2 className="section-title">Where Code Meets Community</h2>
            <p className="section-sub">
              We're the official GeeksforGeeks campus chapter — a student-run technical community
              dedicated to making every member placement-ready and startup-capable.
            </p>
            <p className="section-sub" style={{marginTop: '16px'}}>
              From weekly DSA practice sessions to industry-level hackathons, we create the
              environment where students transform from beginners to builders.
            </p>
          </div>
          <div className="about-split__timeline">
            {milestones.map(m => (
              <div key={m.year} className="timeline-item">
                <div className="timeline-year">{m.year}</div>
                <div className="timeline-content">
                  <h4>{m.title}</h4>
                  <p>{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="section about-mission">
        <div className="container">
          <div className="mission-card">
            <div className="mission-card__icon">🎯</div>
            <p className="section-label">// our mission</p>
            <blockquote className="mission-card__quote">
              "To bridge the gap between academic learning and industry expectations
              by building a culture of coding, collaboration, and continuous growth."
            </blockquote>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section">
        <div className="container">
          <p className="section-label">// what you'll learn</p>
          <h2 className="section-title" style={{marginBottom: '48px'}}>Skills You'll Build</h2>
          <div className="skills-grid">
            {skills.map(s => (
              <div key={s.title} className="skill-card">
                <div className="skill-card__icon">{s.icon}</div>
                <h3 className="skill-card__title">{s.title}</h3>
                <p className="skill-card__desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
