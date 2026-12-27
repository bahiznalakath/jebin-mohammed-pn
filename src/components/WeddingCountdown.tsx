import React, { useEffect, useState } from 'react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { calculateCountdown, type CountdownTime } from '../utils/countdown';

export const WeddingCountdown: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<CountdownTime>(() =>
    calculateCountdown()
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft(calculateCountdown());
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <section
      className="section-block reveal-section"
      aria-labelledby="countdown-heading"
    >
      <p className="section-eyebrow">Counting Down To Forever</p>
      <h2 id="countdown-heading" className="section-title">
        The Celebration Begins In
      </h2>

      {timeLeft.isPassed ? (
        <div className="celebration-banner" role="status">
          <p className="celebration-banner__text">
            {WEDDING_CONFIG.invitation.celebrationMessage}
          </p>
        </div>
      ) : (
        <div className="countdown-grid" role="timer" aria-live="off">
          {units.map((unit) => (
            <div key={unit.label} className="countdown-box">
              <span className="countdown-box__value">
                {String(unit.value).padStart(2, '0')}
              </span>
              <span className="countdown-box__label">{unit.label}</span>
            </div>
          ))}
        </div>
      )}

      <p className="section-caption">
        {WEDDING_CONFIG.event.displayDate} &middot; {WEDDING_CONFIG.event.displayTime} IST
      </p>
    </section>
  );
};
