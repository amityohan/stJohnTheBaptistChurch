export interface ChurchEvent {
  id: string;
  title: string;
  /** ISO date string YYYY-MM-DD when confirmed; null when date is yet to be announced */
  date: string | null;
  /** Optional season/month hint when exact date is TBA */
  tentativePeriod?: string;
  /** Time or service period if provided */
  time: string | null;
  venue: string | null;
  description: string;
  category: 'christmas' | 'worship' | 'outreach' | 'fellowship' | 'lent-easter';
  imagePath?: string | null;
}

export const churchEvents: ChurchEvent[] = [
  {
    id: 'poor-help-program-2026',
    title: 'Poor Help Program',
    date: '2026-11-29',
    time: null,
    venue: 'CSI St. John the Baptist Church, Coonoor',
    description: 'A fellowship with lunch and community care initiative supporting neighbours in need.',
    category: 'outreach',
  },
  {
    id: 'first-sunday-advent-2026',
    title: 'First Sunday of Advent',
    date: '2026-11-29',
    time: 'Morning Worship Service',
    venue: 'Church Sanctuary',
    description:
      'Beginning the four weeks of Advent preparation with the lighting of the Advent wreath, Scripture readings, and choral hymns.',
    category: 'christmas',
  },
  {
    id: 'camp-fire-2026',
    title: 'Annual Christmas Campfire',
    date: '2026-11-29',
    time: 'Evening Fellowship',
    venue: 'Church Premises, Coonoor',
    description:
      'Joyful fellowship to celebrate the birth of Christ with families, youth, and neighbours gathering around warmth and carol singing.',
    category: 'fellowship',
  },
  {
    id: 'candlelight-carol-service-2026',
    title: 'Candlelight Carol Service',
    date: '2026-12-06',
    time: 'Evening Praise & Choir Program',
    venue: 'Church Sanctuary',
    description:
      'An evening of traditional carols, Tamil Christian lyrics, and choir cantatas proclaiming the Christmas message.',
    category: 'christmas',
  },
  {
    id: 'youth-sunday-school-christmas-2026',
    title: 'Youth & Sunday School Christmas Celebration',
    date: null,
    tentativePeriod: 'December 2026',
    time: null,
    venue: 'Parish Hall (Centenary Hall)',
    description:
      'A joyful Christmas celebration led by our Youth Fellowship and Sunday School, featuring nativity plays, music, and fellowship.',
    category: 'christmas',
  },
  {
    id: 'christmas-day-holy-communion-2026',
    title: 'Christmas Day Holy Communion Service',
    date: '2026-12-25',
    time: 'Morning Service',
    venue: 'Church Sanctuary',
    description:
      'A festive morning Holy Communion service celebrating Emmanuel—God with us—followed by parish fellowship.',
    category: 'christmas',
  },
  {
    id: 'new-years-eve-watchnight-2026',
    title: "New Year's Eve Watchnight Service",
    date: '2026-12-31',
    time: 'Night Service',
    venue: 'Church Sanctuary',
    description:
      'A midnight watchnight service giving thanks for the year past and dedicating the coming year to God in prayer and worship.',
    category: 'worship',
  },
];

function getLocalIsoDate(referenceDate: Date = new Date()): string {
  const year = referenceDate.getFullYear();
  const month = String(referenceDate.getMonth() + 1).padStart(2, '0');
  const day = String(referenceDate.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatEventDate(event: ChurchEvent): string {
  if (!event.date) {
    return event.tentativePeriod
      ? `Date to be announced (${event.tentativePeriod})`
      : 'Date to be announced';
  }
  const [year, month, day] = event.date.split('-').map(Number);
  const dateObj = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(dateObj);
}

export function formatShortDateParts(isoDate: string | null): { month: string; day: string; year: string } | null {
  if (!isoDate) return null;
  const [year, month, day] = isoDate.split('-').map(Number);
  const dateObj = new Date(year, month - 1, day);
  return {
    month: new Intl.DateTimeFormat('en-IN', { month: 'short' }).format(dateObj).toUpperCase(),
    day: String(day).padStart(2, '0'),
    year: String(year),
  };
}

export interface CategorizedEvents {
  upcoming: ChurchEvent[];
  tba: ChurchEvent[];
  past: ChurchEvent[];
}

/**
 * Automatically categorizes events into upcoming (today or future),
 * TBA (date not yet confirmed), and past (before today).
 */
export function categorizeEvents(
  events: ChurchEvent[] = churchEvents,
  referenceDate: Date = new Date(),
): CategorizedEvents {
  const todayIso = getLocalIsoDate(referenceDate);

  const upcoming: ChurchEvent[] = [];
  const tba: ChurchEvent[] = [];
  const past: ChurchEvent[] = [];

  for (const event of events) {
    if (!event.date) {
      tba.push(event);
    } else if (event.date >= todayIso) {
      upcoming.push(event);
    } else {
      past.push(event);
    }
  }

  upcoming.sort((a, b) => (a.date ?? '').localeCompare(b.date ?? ''));
  past.sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));

  return { upcoming, tba, past };
}
