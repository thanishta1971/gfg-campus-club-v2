import { useState, useEffect } from 'react';
import './CountdownTimer.css';

function getTimeLeft(target) {
  const diff = new Date(target) - new Date();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  };
}

export default function CountdownTimer({ targetDate, eventName }) {
  const [time, setTime] = useState(() => getTimeLeft(targetDate));

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft(targetDate)), 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  const units = [
    { label: 'Days', value: time.days },
    { label: 'Hours', value: time.hours },
    { label: 'Mins', value: time.minutes },
    { label: 'Secs', value: time.seconds },
  ];

  return (
    <div className="countdown">
      <div className="countdown__label">
        <span className="countdown__dot"></span>
        Next event: <strong>{eventName}</strong>
      </div>
      <div className="countdown__grid">
        {units.map(u => (
          <div key={u.label} className="countdown__unit">
            <div className="countdown__num">{String(u.value).padStart(2, '0')}</div>
            <div className="countdown__sub">{u.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
