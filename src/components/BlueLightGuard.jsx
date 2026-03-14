import { useState, useEffect, useCallback } from 'react';
import './BlueLightGuard.css';

const SESSION_MINUTES = 50;

export default function BlueLightGuard() {
  const [filterOn, setFilterOn] = useState(false);
  const [breakVisible, setBreakVisible] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(SESSION_MINUTES * 60);
  const [dismissed, setDismissed] = useState(false);

  // Countdown timer
  useEffect(() => {
    if (dismissed) return;
    const interval = setInterval(() => {
      setSecondsLeft(s => {
        if (s <= 1) {
          setBreakVisible(true);
          return SESSION_MINUTES * 60; // reset
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [dismissed]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const dismissBreak = useCallback(() => {
    setBreakVisible(false);
  }, []);

  return (
    <>
      {/* Blue light overlay */}
      {filterOn && <div className="blg-overlay" />}

      {/* Break reminder modal */}
      {breakVisible && (
        <div className="blg-modal-bg">
          <div className="blg-modal">
            <div className="blg-modal__icon">👁️</div>
            <h2 className="blg-modal__title">Time for a Break!</h2>
            <p className="blg-modal__desc">
              You've been coding for <strong>{SESSION_MINUTES} minutes</strong>.<br />
              Rest your eyes for 20 seconds — look at something 20 feet away.
            </p>
            <div className="blg-modal__rule">20-20-20 Rule</div>
            <button className="btn btn-primary blg-modal__btn" onClick={dismissBreak}>
              I took a break ✅
            </button>
          </div>
        </div>
      )}

      {/* Floating toggle button */}
      <div className="blg-fab">
        <div className="blg-fab__timer">{mins}:{secs}</div>
        <button
          className={`blg-fab__btn ${filterOn ? 'blg-fab__btn--on' : ''}`}
          onClick={() => setFilterOn(f => !f)}
          title={filterOn ? 'Blue light filter ON — click to turn off' : 'Click to enable blue light filter'}
        >
          🌙
        </button>
      </div>
    </>
  );
}
