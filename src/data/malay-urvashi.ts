import type { Invitation } from './types';

// Malay & Urvashi. Facts only from what Malay has supplied.
// Dates, times, venues, dress codes, the relationship start date, photos and the letter are still to come:
// they stay null so the site shows "to be announced" instead of guessing.
export const malayUrvashi: Invitation = {
  slug: 'malay-urvashi',
  templateId: 'royal-heirloom',
  locale: 'en-IN',
  timeZone: 'Asia/Kolkata',
  theme: 'royal',
  groom: { first: 'Malay', full: 'Malay Adalja', gu: null },
  bride: { first: 'Urvashi', full: 'Urvashi Hinglajiya', gu: null },
  monogram: 'M & U',
  together: { since: null, yearsLabel: 'Nine years' },
  hosts: ['Smt. Harsha Jayesh Adalja', 'The Adalja family', 'The Hinglajiya family'],
  blessingLine: '॥ શ્રી ગણેશાય નમઃ ॥',
  closingLine: '॥ શુભ મંગલ સાવધાન ॥',
  couplePhoto: { src: '/media/couple.jpg', alt: 'An illustrated portrait of Malay and Urvashi in wedding clothes under a palace arch', focus: [.5, .3] },
  story: [],
  letter: null,
  events: [
    { id: 'ganesh', kind: 'ganesh', art: '/media/cards/ganesh.jpg', nameEn: 'Ganesh Sthapana', nameGu: 'ગણેશ સ્થાપના', date: null, start: null, end: null, venue: null, address: null, mapUrl: null, dressCode: null },
    { id: 'mehendi', kind: 'mehendi', art: '/media/cards/mehendi.jpg', nameEn: 'Mehendi', nameGu: 'મહેંદી', date: null, start: null, end: null, venue: null, address: null, mapUrl: null, dressCode: null },
    { id: 'pithi', kind: 'pithi', art: '/media/cards/pithi.jpg', nameEn: 'Pithi', nameGu: 'પીઠી', date: null, start: null, end: null, venue: null, address: null, mapUrl: null, dressCode: null },
    { id: 'garba', kind: 'garba', art: '/media/cards/garba.jpg', nameEn: 'Garba Sandhya', nameGu: 'ગરબા સંધ્યા', date: null, start: null, end: null, venue: null, address: null, mapUrl: null, dressCode: null },
    { id: 'hastmelap', kind: 'hastmelap', art: '/media/cards/hastmelap.jpg', nameEn: 'Hast Melap', nameGu: 'હસ્તમેળાપ', date: null, start: null, end: null, venue: null, address: null, mapUrl: null, dressCode: null },
    { id: 'reception', kind: 'reception', art: '/media/cards/reception.jpg', nameEn: 'Reception', nameGu: 'સ્વાગત સમારંભ', date: null, start: null, end: null, venue: null, address: null, mapUrl: null, dressCode: null },
  ],
  film: { src: '/media/film.mp4', poster: '/media/film-poster.jpg', frames: { base: '/media/film/', n: 120 } },
  rsvp: { whatsapp: '917567551199', deadline: null },
  share: { title: 'Malay weds Urvashi', text: 'You are invited to the wedding celebrations of Malay and Urvashi.' },
};
