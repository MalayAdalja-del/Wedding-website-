// The invitation data model. Designs (templates) read this; they never hold wedding facts themselves.
// Anything not yet confirmed is `null` and renders as "to be announced", never as an invented value.

export type ThemeId = 'royal' | 'modern';

export interface Person {
  first: string;
  full: string;
  /** Gujarati spelling, shown only once approved. */
  gu?: string | null;
}

export interface Photo {
  src: string;
  alt: string;
  /** Focal point for cropping, 0-1. */
  focus?: [number, number];
}

export interface WeddingEvent {
  id: string;
  /** Key that picks the card motif in each design. */
  kind: 'ganesh' | 'mehendi' | 'pithi' | 'garba' | 'hastmelap' | 'reception' | 'custom';
  nameEn: string;
  nameGu: string;
  /** ISO date YYYY-MM-DD, or null until confirmed. */
  date: string | null;
  /** 24h HH:MM, or null until confirmed. */
  start: string | null;
  end: string | null;
  venue: string | null;
  address: string | null;
  mapUrl: string | null;
  dressCode: string | null;
  description?: string | null;
  /** Illustration for the card front (Gemini art supplied by the couple). */
  art?: string | null;
}

export interface StoryChapter {
  id: string;
  title: string;
  line: string;
  photos: Photo[];
}

export interface Invitation {
  slug: string;
  templateId: 'royal-heirloom';
  locale: 'en-IN' | 'en-GB' | 'en-US';
  timeZone: string;
  theme: ThemeId;
  groom: Person;
  bride: Person;
  monogram: string;
  /** Relationship start, ISO date. Null means the "nine years" line stays symbolic, no live counter. */
  together: { since: string | null; yearsLabel: string };
  hosts: string[];
  blessingLine: string;
  closingLine: string;
  couplePhoto: Photo | null;
  story: StoryChapter[];
  letter: { from: string; to: string; body: string[] } | null;
  events: WeddingEvent[];
  film: { src: string; poster: string; frames?: { base: string; n: number } } | null;
  rsvp: { whatsapp: string; deadline: string | null };
  share: { title: string; text: string };
}
