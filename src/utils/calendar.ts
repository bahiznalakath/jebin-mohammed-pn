import { WEDDING_CONFIG } from '../config/weddingConfig';

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

interface LocalDateParts {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
}

function getStartAndEndParts(): { start: LocalDateParts; end: LocalDateParts } {
  const { year, month, day, hour24, minute, durationMinutes } = WEDDING_CONFIG.event;
  const startUtc = new Date(Date.UTC(year, month - 1, day, hour24, minute, 0));
  const endUtc = new Date(startUtc.getTime() + durationMinutes * 60 * 1000);

  return {
    start: {
      year: startUtc.getUTCFullYear(),
      month: startUtc.getUTCMonth() + 1,
      day: startUtc.getUTCDate(),
      hour: startUtc.getUTCHours(),
      minute: startUtc.getUTCMinutes(),
    },
    end: {
      year: endUtc.getUTCFullYear(),
      month: endUtc.getUTCMonth() + 1,
      day: endUtc.getUTCDate(),
      hour: endUtc.getUTCHours(),
      minute: endUtc.getUTCMinutes(),
    },
  };
}

function formatIcsLocalDateTime(parts: LocalDateParts): string {
  return `${parts.year}${pad2(parts.month)}${pad2(parts.day)}T${pad2(parts.hour)}${pad2(parts.minute)}00`;
}

function formatIcsUtcStamp(date: Date): string {
  return (
    `${date.getUTCFullYear()}${pad2(date.getUTCMonth() + 1)}${pad2(date.getUTCDate())}` +
    `T${pad2(date.getUTCHours())}${pad2(date.getUTCMinutes())}${pad2(date.getUTCSeconds())}Z`
  );
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export function buildGoogleCalendarUrl(): string {
  const { start, end } = getStartAndEndParts();
  const { calendarTitle, calendarDescription, timezone } = WEDDING_CONFIG.event;
  const { fullAddress } = WEDDING_CONFIG.venue;

  const datesParam = `${formatIcsLocalDateTime(start)}/${formatIcsLocalDateTime(end)}`;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: calendarTitle,
    dates: datesParam,
    ctz: timezone,
    location: fullAddress,
    details: calendarDescription,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function buildIcsContent(): string {
  const { start, end } = getStartAndEndParts();
  const { calendarTitle, calendarDescription, timezone } = WEDDING_CONFIG.event;
  const { fullAddress } = WEDDING_CONFIG.venue;

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Jebin and Shada//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VTIMEZONE',
    `TZID:${timezone}`,
    'X-LIC-LOCATION:Asia/Kolkata',
    'BEGIN:STANDARD',
    'TZOFFSETFROM:+0530',
    'TZOFFSETTO:+0530',
    'TZNAME:IST',
    'DTSTART:19700101T000000',
    'END:STANDARD',
    'END:VTIMEZONE',
    'BEGIN:VEVENT',
    `UID:wedding-jebin-shada-${start.year}${pad2(start.month)}${pad2(start.day)}@jebinshada.wedding`,
    `DTSTAMP:${formatIcsUtcStamp(new Date())}`,
    `DTSTART;TZID=${timezone}:${formatIcsLocalDateTime(start)}`,
    `DTEND;TZID=${timezone}:${formatIcsLocalDateTime(end)}`,
    `SUMMARY:${escapeIcsText(calendarTitle)}`,
    `LOCATION:${escapeIcsText(fullAddress)}`,
    `DESCRIPTION:${escapeIcsText(calendarDescription)}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return `${lines.join('\r\n')}\r\n`;
}

export function downloadIcsFile(): void {
  const icsContent = buildIcsContent();
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = 'wedding-jebin-and-shada.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
