import React, { useState } from 'react';
import { CalendarPlus, Download, Check } from 'lucide-react';
import { buildGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';

export const CalendarActions: React.FC = () => {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadIcs = () => {
    downloadIcsFile();
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <section
      className="section-block reveal-section"
      aria-labelledby="calendar-heading"
    >
      <p className="section-eyebrow">Save The Date</p>
      <h2 id="calendar-heading" className="section-title">
        Add To Your Calendar
      </h2>
      <p className="section-description">
        Mark Sunday, 10 January 2027 at 4:30 PM IST so you don&apos;t miss a moment.
      </p>

      <div className="action-button-group">
        <a
          href={buildGoogleCalendarUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          <CalendarPlus size={16} strokeWidth={1.8} aria-hidden="true" />
          <span>ADD TO GOOGLE CALENDAR</span>
        </a>

        <button
          type="button"
          onClick={handleDownloadIcs}
          className="btn-secondary"
        >
          {downloaded ? (
            <>
              <Check size={16} strokeWidth={1.8} aria-hidden="true" />
              <span>CALENDAR FILE DOWNLOADED</span>
            </>
          ) : (
            <>
              <Download size={16} strokeWidth={1.8} aria-hidden="true" />
              <span>DOWNLOAD CALENDAR INVITATION (.ICS)</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
};
