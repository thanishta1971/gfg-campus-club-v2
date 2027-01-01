import { useState, useEffect } from 'react';
import './Contact.css';

const STORAGE_KEY = 'gfg_contact_form';

const perks = [
  { icon: '🏆', title: 'Hackathon Access', desc: 'Priority registration for all club hackathons and contests.' },
  { icon: '🧑‍💻', title: 'Mentorship', desc: 'Get paired with seniors for placement prep and project guidance.' },
  { icon: '📜', title: 'Certificates', desc: 'Official club certificates for events, workshops, and contributions.' },
  { icon: '🤝', title: 'Network', desc: 'Connect with alumni at top companies — Google, Amazon, Flipkart.' },
];

const faqs = [
  { q: 'Who can join the GfG Campus Club?', a: 'Any student enrolled in our college can join — from 1st year to final year, any department. We welcome complete beginners too!' },
  { q: 'Is there a membership fee?', a: 'No! The club is completely free to join. Some events may have a nominal registration fee, but general membership is always free.' },
  { q: 'Do I need prior coding experience?', a: 'Not at all. We have sessions for all levels — absolute beginners to experienced coders. You just need the willingness to learn.' },
  { q: 'How often does the club meet?', a: 'We have weekly sessions every Saturday at 4 PM. Events like hackathons and workshops happen monthly or bi-monthly.' },
  { q: 'Will I get certificates for attending?', a: 'Yes! Official GfG Campus Club certificates are given for workshops, events, and active contributions to the club.' },
  { q: 'Can I suggest an event or workshop topic?', a: 'Absolutely! Use the contact form or reach us on Discord. We love member-driven ideas and run events based on popular demand.' },
];

const EMPTY_FORM = { name: '', email: '', year: '', message: '' };

const hasContent = form => Object.values(form).some(v => v.trim() !== '');

export default function Contact() {
  // Load saved form from localStorage on first render
  const [form, setForm] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : EMPTY_FORM;
    } catch {
      return EMPTY_FORM;
    }
  });

  const [draftRestored] = useState(() => hasContent(form));
  const [edited, setEdited] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [openFaq, setOpenFaq] = useState(null);
  const [saveStatus, setSaveStatus] = useState(''); // 'saving' | 'saved' | ''

  // Auto-save to localStorage whenever form changes
  useEffect(() => {
    if (submitted || !edited) return;
    setSaveStatus('saving');
    const timeout = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
        setSaveStatus('saved');
        setTimeout(() => setSaveStatus(''), 2000);
      } catch {
        setSaveStatus('');
      }
    }, 600); // debounce 600ms
    return () => clearTimeout(timeout);
  }, [form, submitted, edited]);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  };

  const handleChange = e => {
    setEdited(true);
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors(err => ({ ...err, [e.target.name]: '' }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    // Clear saved draft on successful submit
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
    setSubmitted(true);
  };

  const hasDraft = hasContent(form);

  // Stop auto-save as well, so the cleared draft is not written straight back.
  const clearDraft = () => {
    setEdited(false);
    setSaveStatus('');
    setForm(EMPTY_FORM);
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
  };

  return (
    <div className="contact-page">
      <section className="page-header">
        <div className="container">
          <p className="section-label">// contact & join</p>
          <h1 className="page-header__title">Let's Talk Code</h1>
          <p className="page-header__sub">Have a question or want to join? Fill out the form — we reply within 24 hours.</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">

          {/* FORM */}
          <div className="contact-form-wrap">
            <p className="section-label">// send a message</p>
            <div className="contact-form-title-row">
              <h2 className="contact-form-title">Get In Touch</h2>
              {/* Save status indicator */}
              {!submitted && saveStatus === 'saving' && (
                <span className="save-status save-status--saving">💾 Saving...</span>
              )}
              {!submitted && saveStatus === 'saved' && (
                <span className="save-status save-status--saved">✅ Draft saved</span>
              )}
              {!submitted && draftRestored && !edited && hasDraft && (
                <span className="save-status save-status--draft">📝 Draft restored</span>
              )}
            </div>

            {submitted ? (
              <div className="contact-success">
                <div className="contact-success__icon">✅</div>
                <h3>Message Sent!</h3>
                <p>Thanks for reaching out. We'll get back to you within 24 hours.</p>
                <button className="btn btn-outline" onClick={() => { setSubmitted(false); clearDraft(); }}>
                  Send Another
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className={`form-group ${errors.name ? 'form-group--error' : ''}`}>
                    <label>Full Name</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Arjun Sharma"
                      value={form.name}
                      onChange={handleChange}
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>
                  <div className={`form-group ${errors.email ? 'form-group--error' : ''}`}>
                    <label>College Email</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="you@college.edu"
                      value={form.email}
                      onChange={handleChange}
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label>Year of Study</label>
                  <select name="year" value={form.year} onChange={handleChange}>
                    <option value="">Select year</option>
                    <option value="1">1st Year</option>
                    <option value="2">2nd Year</option>
                    <option value="3">3rd Year</option>
                    <option value="4">4th Year</option>
                    <option value="pg">PG Student</option>
                  </select>
                </div>

                <div className={`form-group ${errors.message ? 'form-group--error' : ''}`}>
                  <label>Message</label>
                  <textarea
                    name="message"
                    placeholder="Tell us about yourself, what you want to learn, or any questions..."
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                  />
                  {errors.message && <span className="form-error">{errors.message}</span>}
                </div>

                <div className="contact-form__actions">
                  <button type="submit" className="btn btn-primary contact-form__submit">
                    Send Message →
                  </button>
                  {hasDraft && (
                    <button
                      type="button"
                      className="btn btn-outline contact-form__clear"
                      onClick={clearDraft}
                    >
                      Clear Draft
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>

          {/* SIDEBAR */}
          <div className="contact-sidebar">
            <div className="join-club-card">
              <p className="section-label">// join the club</p>
              <h3 className="join-club-card__title">Why Join GfG Club?</h3>
              <div className="join-club-perks">
                {perks.map(p => (
                  <div key={p.title} className="perk-item">
                    <span className="perk-icon">{p.icon}</span>
                    <div>
                      <h4>{p.title}</h4>
                      <p>{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="contact-info-card">
              <h4>Reach Us Directly</h4>
              <div className="contact-info-item">
                <span>📧</span>
                <a href="mailto:gfgclub@college.edu">gfgclub@college.edu</a>
              </div>
              <div className="contact-info-item">
                <span>💬</span>
                <a href="https://discord.com" target="_blank" rel="noreferrer">Discord Server</a>
              </div>
              <div className="contact-info-item">
                <span>📍</span>
                <span>CS Dept Lab, Block A, 2nd Floor</span>
              </div>
              <div className="contact-info-item">
                <span>🕒</span>
                <span>Meetings: Every Saturday, 4 PM</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section faq-section">
        <div className="container">
          <p className="section-label">// faq</p>
          <h2 className="section-title" style={{marginBottom: '36px'}}>Frequently Asked Questions</h2>
          <div className="faq-list">
            {faqs.map((faq, i) => (
              <div key={i} className={`faq-item ${openFaq === i ? 'faq-item--open' : ''}`}>
                <button className="faq-question" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span>{faq.q}</span>
                  <span className="faq-icon">{openFaq === i ? '−' : '+'}</span>
                </button>
                {openFaq === i && (
                  <div className="faq-answer">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
