import type { Invitation, WeddingEvent } from '../data/types';

export const TBA = 'To be announced';

export function fmtDate(e: WeddingEvent, inv: Invitation): string {
  if (!e.date) return TBA;
  const d = new Date(`${e.date}T12:00:00`);
  return new Intl.DateTimeFormat(inv.locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(d);
}

export function fmtTime(e: WeddingEvent, inv: Invitation): string | null {
  if (!e.start) return null;
  const t = (s: string) => new Intl.DateTimeFormat(inv.locale, { hour: 'numeric', minute: '2-digit' }).format(new Date(`2000-01-01T${s}:00`));
  return e.end ? `${t(e.start)} to ${t(e.end)}` : t(e.start);
}

/** Google Calendar link, only when the date and start time are known. */
export function calendarUrl(e: WeddingEvent, inv: Invitation): string | null {
  if (!e.date || !e.start) return null;
  const s = `${e.date.replace(/-/g, '')}T${e.start.replace(':', '')}00`;
  const end = e.end ?? `${String((+e.start.slice(0, 2) + 2) % 24).padStart(2, '0')}:${e.start.slice(3)}`;
  const f = `${e.date.replace(/-/g, '')}T${end.replace(':', '')}00`;
  const q = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${e.nameEn}: ${inv.groom.first} & ${inv.bride.first}`,
    dates: `${s}/${f}`,
    ctz: inv.timeZone,
    location: [e.venue, e.address].filter(Boolean).join(', '),
  });
  return `https://calendar.google.com/calendar/render?${q}`;
}

export function whatsappRsvp(inv: Invitation, name: string, count: number, attending: boolean, note: string): string {
  const lines = attending
    ? [`Namaste! This is ${name}.`, `We will attend the wedding of ${inv.groom.first} & ${inv.bride.first}.`, `Guests: ${count}`]
    : [`Namaste! This is ${name}.`, `Sorry, we will not be able to attend the wedding of ${inv.groom.first} & ${inv.bride.first}. Sending our blessings.`];
  if (note.trim()) lines.push(`Message: ${note.trim()}`);
  return `https://wa.me/${inv.rsvp.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
}
