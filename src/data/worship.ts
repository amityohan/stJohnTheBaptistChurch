export interface WorshipService {
  id: string;
  name: string;
  day: string;
  time: string;
  description: string;
  category: 'sunday' | 'communion' | 'education';
  note?: string;
}

export interface RecurringGathering {
  id: string;
  title: string;
  cadence: string;
  description: string;
}

export interface SeasonalObservance {
  id: string;
  season: string;
  period: string;
  overview: string;
  services: {
    name: string;
    description: string;
  }[];
}

/**
 * Centrally configurable worship schedule.
 * Note: Holy Communion timings are awaiting final confirmation from the church administration.
 */
export const worshipConfig = {
  holyCommunionSchedulePendingConfirmation: true,
};

export const regularServices: WorshipService[] = [
  {
    id: 'first-sunday-service',
    name: 'First Sunday Service',
    day: 'Every Sunday',
    time: '7:30 AM – 9:00 AM',
    description:
      'Morning liturgical worship with Scripture readings, traditional CSI hymns, Tamil Christian lyrics, and sermon.',
    category: 'sunday',
  },
  {
    id: 'second-sunday-service',
    name: 'Second Sunday Service',
    day: 'Every Sunday',
    time: '9:30 AM – 11:30 AM',
    description:
      'Main congregational Sunday worship service with parish choir, liturgical prayers, and ministry of the Word.',
    category: 'sunday',
  },
  {
    id: 'sunday-school',
    name: 'Sunday School',
    day: 'Every Sunday',
    time: '9:30 AM – 11:00 AM',
    description:
      'Age-appropriate Bible lessons, joyful singing, memory verses, and Christian fellowship for children and teenagers.',
    category: 'education',
  },
  {
    id: 'holy-communion',
    name: 'Holy Communion Service',
    day: '1st, 3rd & 5th Sundays of Every Month',
    time: '7:00 AM & 9:30 AM',
    description:
      'Celebration of the Lord’s Supper uniting the congregation in thanksgiving, remembrance, and spiritual renewal.',
    category: 'communion',
  },
];

export const regularAndMonthlyGatherings: RecurringGathering[] = [
  {
    id: 'first-sunday-communion',
    title: 'First Sunday Holy Communion',
    cadence: 'First Sunday of Every Month',
    description:
      'Observed on the first Sunday of every month, bringing the entire congregation together around the Lord’s Table.',
  },
  {
    id: 'fasting-intercessory-prayer',
    title: 'Fasting & Intercessory Prayer',
    cadence: 'Monthly & Seasonal',
    description:
      'Dedicated prayer gatherings where members intercede for families, the sick, the church, missionaries, and the nation.',
  },
  {
    id: 'cottage-prayer-meetings',
    title: 'Area Cottage Prayer Meetings',
    cadence: 'Regular Neighborhood Fellowships',
    description:
      'Home-based evening fellowships held across neighborhoods in Coonoor for Scripture reading, hymn singing, and mutual encouragement.',
  },
];

export const specialDiocesanAndParishSundays: RecurringGathering[] = [
  {
    id: 'watchnight-covenant',
    title: "New Year's Watchnight & Covenant Service",
    cadence: 'December 31st & January 1st',
    description:
      "A midnight service on December 31st followed by a New Year's Day Covenant Service dedicating the year ahead to God.",
  },
  {
    id: 'harvest-festival',
    title: 'Harvest Festival (Ingathering)',
    cadence: 'Annual Thanksgiving',
    description:
      "A joyful Thanksgiving celebration where families bring first fruits, produce, and offerings in gratitude for God's provision.",
  },
  {
    id: 'wing-ministry-sundays',
    title: 'Wing & Ministry Sundays',
    cadence: 'Scheduled Throughout the Year',
    description:
      "Dedicated services led by our Women's Fellowship, Youth Fellowship, and Sunday School, highlighting the gifts and service of every generation.",
  },
];

export const seasonalObservances: SeasonalObservance[] = [
  {
    id: 'christmas-season',
    season: 'Christmas Season',
    period: 'December (Advent – December 25th)',
    overview:
      "During the festive winter season in the Nilgiris, our congregation gathers to share the joy and hope of Christ's birth through music, prayer, and community giving.",
    services: [
      {
        name: 'Advent Sundays',
        description:
          'Four weeks of spiritual preparation marked by the lighting of the Advent wreath, Scripture readings, and choral hymns.',
      },
      {
        name: 'Candlelight Carol Service',
        description:
          'An evening of traditional carols, Tamil Christian lyrics, and choir cantatas proclaiming the Christmas message.',
      },
      {
        name: 'Sunday School Programs',
        description: 'Joyful nativity plays and Christmas presentations by Sunday School students.',
      },
      {
        name: 'Annual Christmas Campfire',
        description:
          "Held amidst the crisp December evenings of Coonoor, bringing families, youth, and neighbours together around warmth, carol singing, and joyful fellowship to celebrate the birth of Christ.",
      },
      {
        name: 'Christmas Day Worship',
        description:
          'A festive morning Holy Communion service celebrating Emmanuel—God with us—followed by parish fellowship.',
      },
    ],
  },
  {
    id: 'lent-easter-season',
    season: 'Lent & Easter Season',
    period: 'March – April',
    overview:
      'Our journey to Easter begins with forty days of reflection and renewal, culminating in the triumph of Resurrection Sunday.',
    services: [
      {
        name: 'Ash Wednesday & Lenten Devotions',
        description:
          'Special evening prayer services, fasting prayers, and area cottage meetings focused on repentance and spiritual renewal.',
      },
      {
        name: 'Palm Sunday & Passion Week',
        description:
          'A celebratory Palm Sunday procession followed by daily evening meditations, Maundy Thursday Holy Communion, and a solemn Good Friday service reflecting on the Cross.',
      },
      {
        name: 'Easter Sunrise & Resurrection Worship',
        description:
          'An early dawn service celebrating the risen Saviour, followed by joyful Easter morning worship and choir anthems.',
      },
    ],
  },
];
