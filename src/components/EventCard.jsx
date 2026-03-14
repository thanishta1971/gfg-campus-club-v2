import './EventCard.css';

const typeConfig = {
  hackathon: { tag: 'Hackathon', tagClass: 'tag-red', icon: '⚡' },
  workshop: { tag: 'Workshop', tagClass: 'tag-green', icon: '🛠' },
  contest: { tag: 'Contest', tagClass: 'tag-yellow', icon: '🏆' },
};

export default function EventCard({ title, date, description, type, seats, onRegister }) {
  const config = typeConfig[type] || typeConfig.workshop;

  return (
    <div className="event-card">
      <div className="event-card__top">
        <span className={`tag ${config.tagClass}`}>{config.icon} {config.tag}</span>
        {seats && <span className="event-card__seats">{seats} seats left</span>}
      </div>
      <h3 className="event-card__title">{title}</h3>
      <p className="event-card__desc">{description}</p>
      <div className="event-card__footer">
        <div className="event-card__date">
          <span className="event-card__date-icon">📅</span>
          <span>{date}</span>
        </div>
        <button
          className="btn btn-outline event-card__btn"
          onClick={onRegister}
        >
          Register →
        </button>
      </div>
      <div className="event-card__glow"></div>
    </div>
  );
}
