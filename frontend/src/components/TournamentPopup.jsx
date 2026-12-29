// components/TournamentPopup.jsx
import React, { useEffect, useRef, useState } from 'react';
import './TournamentPopup.css';

const REGISTER_URL = 'https://forms.gle/Yd5cWgc27j259LKr7';
const SESSION_KEY = 'halfcon_tournament_popup_seen';
// Dec. 31, 2026 23:59:59 Africa/Lagos (UTC+1) — the popup removes itself
// after the tournament, no code change needed.
const EXPIRES_AT = new Date('2026-12-31T23:59:59+01:00').getTime();

function shouldShow() {
  if (Date.now() > EXPIRES_AT) return false;
  try {
    return !window.sessionStorage.getItem(SESSION_KEY);
  } catch {
    return true;
  }
}

export default function TournamentPopup() {
  const [open, setOpen] = useState(shouldShow);
  const registerRef = useRef(null);

  const close = () => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Session storage unavailable — closing still works for this view.
    }
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return undefined;

    registerRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="tournament-popup-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div
        className="tournament-popup"
        role="dialog"
        aria-modal="true"
        aria-label="Halfcon Gaming Tournament — Dec. 31 registration"
      >
        <button
          type="button"
          className="tournament-popup-close"
          aria-label="Close tournament popup"
          onClick={close}
        >
          ✕
        </button>
        <p className="tournament-popup-kicker">Dec. 31, online</p>
        <h2 className="tournament-popup-title">🎮 HALFCON GAMING TOURNAMENT</h2>
        <p className="tournament-popup-tagline">Compete &amp; win. Show your skills.</p>
        <p className="tournament-popup-games">
          eFootball • EA FC • Call of Duty: Mobile • Mortal Kombat
        </p>
        <a
          ref={registerRef}
          className="tournament-popup-register"
          href={REGISTER_URL}
          onClick={close}
        >
          Register now 🎮
        </a>
        <button type="button" className="tournament-popup-not-now" onClick={close}>
          Not now
        </button>
      </div>
    </div>
  );
}
