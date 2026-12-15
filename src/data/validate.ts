import type { Invitation } from './types';

/** Returns a list of problems. Empty means the invitation can render. */
export function validate(inv: Invitation): string[] {
  const p: string[] = [];
  const iso = /^\d{4}-\d{2}-\d{2}$/, hm = /^\d{2}:\d{2}$/;
  if (!inv.groom.first || !inv.bride.first) p.push('Both first names are required.');
  if (!/^\d{10,15}$/.test(inv.rsvp.whatsapp)) p.push('RSVP WhatsApp number must be digits with country code.');
  if (inv.together.since && !iso.test(inv.together.since)) p.push('together.since must be YYYY-MM-DD.');
  const ids = new Set<string>();
  for (const e of inv.events) {
    if (ids.has(e.id)) p.push(`Duplicate event id ${e.id}.`);
    ids.add(e.id);
    if (e.date && !iso.test(e.date)) p.push(`${e.nameEn}: date must be YYYY-MM-DD.`);
    if (e.start && !hm.test(e.start)) p.push(`${e.nameEn}: start must be HH:MM.`);
    if (e.end && !hm.test(e.end)) p.push(`${e.nameEn}: end must be HH:MM.`);
    if (e.mapUrl && !/^https:\/\//.test(e.mapUrl)) p.push(`${e.nameEn}: mapUrl must be https.`);
  }
  return p;
}
