export interface WeddingConfig {
  couple: {
    groomName: string;
    groomShortName: string;
    groomParents: string;
    brideName: string;
    brideShortName: string;
    brideParents: string;
    combinedShortNames: string;
  };
  invitation: {
    coverSubtitle: string;
    openButtonLabel: string;
    introLine: string;
    celebrationMessage: string;
    footerBlessing: string;
  };
  event: {
    /** Configurable wedding year */
    year: number;
    /** 1-12 */
    month: number;
    /** 1-31 */
    day: number;
    /** 24-hour format (0-23) */
    hour24: number;
    /** 0-59 */
    minute: number;
    /** Default duration in minutes for calendar events */
    durationMinutes: number;
    timezone: string;
    weekdayLabel: string;
    monthLabel: string;
    displayDate: string;
    displayTime: string;
    calendarTitle: string;
    calendarDescription: string;
  };
  venue: {
    name: string;
    cardLocality: string;
    fullAddress: string;
    directionsUrl: string;
    /** Optional embedded map query for lightweight preview */
    mapEmbedQuery: string;
  };
  media: {
    audioSrc: string;
    audioTitle: string;
    ogImage: string;
  };
  sharing: {
    title: string;
    /** Optional canonical public URL; falls back to window.location.href when empty */
    publicUrl: string;
    messageTemplate: (url: string) => string;
  };
}

export const WEDDING_CONFIG: WeddingConfig = {
  couple: {
    groomName: 'Jebin Mohammed pn',
    groomShortName: 'Jebin',
    groomParents: 'S/O Majeed Pananilath & Jaseena Vettekodan',
    brideName: 'Shada Mariyam p',
    brideShortName: 'Shada',
    brideParents: 'D/O Firose Paramban & Haseena Paduppan',
    combinedShortNames: 'Jebin & Shada',
  },
  invitation: {
    coverSubtitle: 'You Are Cordially Invited',
    openButtonLabel: 'OPEN INVITATION',
    introLine:
      'We Cordially Invite You To Share In The Joy Of The Wedding Of Our Beloved Son',
    celebrationMessage: 'Today We Celebrate Love',
    footerBlessing: 'With Love & Blessings',
  },
  event: {
    year: 2027,
    month: 1,
    day: 10,
    hour24: 16,
    minute: 30,
    durationMinutes: 120,
    timezone: 'Asia/Kolkata',
    weekdayLabel: 'Sunday',
    monthLabel: 'January',
    displayDate: 'Sunday, 10 January 2027',
    displayTime: '4:30 PM',
    calendarTitle: 'Wedding of Jebin & Shada',
    calendarDescription:
      'We cordially invite you to share in the joy of the wedding of Jebin Mohammed pn (S/O Majeed Pananilath & Jaseena Vettekodan) & Shada Mariyam p (D/O Firose Paramban & Haseena Paduppan) at Deluxe Convention Center, Pathapiriyam, Edavanna, Kerala, India.',
  },
  venue: {
    name: 'Deluxe Convention Center',
    cardLocality: 'Pathapiriyam, Edavanna',
    fullAddress: 'Deluxe Convention Center, Pathapiriyam, Edavanna, Kerala, India',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Deluxe+Convention+Center+Pathapiriyam+Edavanna+Kerala',
    mapEmbedQuery: 'Deluxe Convention Center Pathapiriyam Edavanna Kerala',
  },
  media: {
    audioSrc: '/audio/wedding-melody.wav',
    audioTitle: 'Wedding Instrumental',
    ogImage: '/og-invitation.jpg',
  },
  sharing: {
    title: 'Jebin & Shada | Wedding Invitation',
    publicUrl: '',
    messageTemplate: (url: string) =>
      `You are warmly invited to celebrate the wedding of Jebin & Shada. Join us on 10 January 2027 at 4:30 PM at Deluxe Convention Center, Edavanna.\n\nWe look forward to celebrating this special day with you!\n\n${url}`,
  },
};
