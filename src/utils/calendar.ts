import { weddingConfig } from '../config/wedding';

function formatUtcTimestamp(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function getEventBounds() {
  const start = new Date(weddingConfig.date.iso);
  const end = new Date(
    start.getTime() + weddingConfig.date.calendarDurationHours * 60 * 60 * 1000
  );
  return { start, end };
}

export function getGoogleCalendarUrl(): string {
  const { start, end } = getEventBounds();
  const { church } = weddingConfig.venues;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: weddingConfig.date.calendarTitle,
    dates: `${formatUtcTimestamp(start)}/${formatUtcTimestamp(end)}`,
    details: weddingConfig.date.calendarDescription,
    location: `${church.name}, ${church.address}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsFile(): void {
  const { start, end } = getEventBounds();
  const { church } = weddingConfig.venues;
  const now = formatUtcTimestamp(new Date());

  const escapeIcs = (str: string) =>
    str.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Wedding RSVP//Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:wedding-${formatUtcTimestamp(start)}@wedding-rsvp`,
    `DTSTAMP:${now}`,
    `DTSTART:${formatUtcTimestamp(start)}`,
    `DTEND:${formatUtcTimestamp(end)}`,
    `SUMMARY:${escapeIcs(weddingConfig.date.calendarTitle)}`,
    `DESCRIPTION:${escapeIcs(weddingConfig.date.calendarDescription)}`,
    `LOCATION:${escapeIcs(`${church.name}, ${church.address}`)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([icsLines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'wedding-invitation.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
