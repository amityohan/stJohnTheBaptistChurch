export interface MinistryPhoto {
  src: string;
  alt: string;
  caption?: string;
}

export interface MinistryActivity {
  title: string;
  description: string;
}

export interface Ministry {
  id: string;
  name: string;
  /** Only ministries with confirmed descriptions are published on the public page */
  published: boolean;
  shortDescription: string;
  introduction: string;
  activities: MinistryActivity[];
  coordinator: string | null;
  coordinatorRole: string;
  meetingSchedule: string | null;
  photos: MinistryPhoto[];
}

export const allMinistries: Ministry[] = [
  {
    id: 'sunday-school',
    name: 'Sunday School',
    published: true,
    shortDescription:
      'Nurturing the faith, values, and spiritual growth of children and teenagers through Bible lessons, singing, and VBS.',
    introduction:
      'The Sunday School at CSI St. John the Baptist Church, Coonoor, is a vibrant weekly ministry dedicated to nurturing the faith, values, and spiritual growth of children and teenagers in the parish.',
    activities: [
      {
        title: 'Biblical Foundation',
        description:
          'Teachers guide students through age-appropriate Bible lessons, memory verses, and Christian principles to build a strong moral and spiritual foundation.',
      },
      {
        title: 'Music & Fellowship',
        description:
          'Sessions include joyful singing, interactive storytelling, and group activities that help young members form lasting friendships within the church community.',
      },
      {
        title: 'Special Events',
        description:
          'Throughout the year, students actively participate in parish life by leading Vacation Bible School (VBS), performing in Christmas nativity plays, and celebrating annual Sunday School rally days.',
      },
    ],
    coordinator: 'Mrs. Esther',
    coordinatorRole: 'Sunday School Superintendent / Coordinator',
    meetingSchedule: 'Every Sunday, 9:30 AM – 11:00 AM',
    photos: [
      {
        src: '/images/ministries/sunday-school/sunday-school-01.jpg',
        alt: 'Sunday School children and teachers gathered at CSI St. John the Baptist Church, Coonoor',
        caption: 'Sunday School Fellowship',
      },
      {
        src: '/images/ministries/sunday-school/sunday-school-02.jpg',
        alt: 'Sunday School students participating in a church ministry gathering',
        caption: 'Sunday School Activities',
      },
    ],
  },
  {
    id: 'youth-fellowship',
    name: 'Youth Fellowship',
    published: true,
    shortDescription:
      'Bringing young adults together for worship, Bible study, music, Christmas campfires, and regional Nilgiri conventions.',
    introduction:
      'The Youth Fellowship of CSI St. John the Baptist Church, Coonoor is an active ministry for young adults in the congregation. It brings young people together to grow in faith, serve the church community, and take part in regional church events across the Nilgiris.',
    activities: [
      {
        title: 'Worship & Fellowship',
        description:
          'Members gather regularly for praise and worship, prayer, and Bible study to build spiritual maturity and Christian friendship.',
      },
      {
        title: 'Music & Arts',
        description:
          'The group actively participates in singing, instrumental music, and seasonal programs such as Christmas campfires and youth festivals.',
      },
      {
        title: 'Inter-Church Events',
        description:
          'The fellowship represents the parish at regional youth conventions and competitions, including the Nilgiri area Youth Advent Festival.',
      },
    ],
    coordinator: 'Mr. Ashok',
    coordinatorRole: 'Youth Fellowship Coordinator',
    meetingSchedule: null,
    photos: [
      {
        src: '/images/ministries/youth-fellowship/youth-fellowship-01.jpg',
        alt: 'Youth Fellowship members of CSI St. John the Baptist Church, Coonoor',
        caption: 'Youth Fellowship Gathering',
      },
      {
        src: '/images/ministries/youth-fellowship/youth-fellowship-02.jpg',
        alt: 'Youth Fellowship participating in worship and parish activities',
        caption: 'Youth Fellowship Ministry',
      },
    ],
  },
  {
    id: 'womens-fellowship',
    name: "Women's Fellowship",
    published: true,
    shortDescription:
      'Uniting women of all ages in prayer, Scripture reading, home visits, charity drives, and diocesan conferences.',
    introduction:
      "The Women's Fellowship of CSI St. John the Baptist Church, Coonoor is an active parish wing operating under the CSI Coimbatore Diocese Women's Fellowship. It unites women of all ages in the congregation to grow in Christian faith, support families, and serve the local community.",
    activities: [
      {
        title: 'Prayer & Bible Study',
        description:
          'Members gather regularly for intercessory prayer, Scripture reading, and spiritual encouragement.',
      },
      {
        title: 'Community Care & Outreach',
        description:
          'The group visits sick, elderly, and homebound parish members to offer prayer and companionship, and participates in charity drives and welfare support for families in need.',
      },
      {
        title: 'Church & Diocesan Events',
        description:
          "The fellowship leads special worship services such as Women's Sunday and joins regional conferences across the Nilgiris and CSI Coimbatore Diocese.",
      },
    ],
    coordinator: 'Mrs. Rachel Sam',
    coordinatorRole: "Women's Fellowship Coordinator",
    meetingSchedule: null,
    photos: [
      {
        src: '/images/ministries/womens-fellowship/womens-fellowship-01.jpg',
        alt: "Women's Fellowship members gathered at CSI St. John the Baptist Church, Coonoor",
        caption: "Women's Fellowship Gathering",
      },
      {
        src: '/images/ministries/womens-fellowship/womens-fellowship-02.jpg',
        alt: "Women's Fellowship members participating in parish fellowship at CSI St. John the Baptist Church, Coonoor",
        caption: "Women's Fellowship Ministry",
      },
    ],
  },
  {
    id: 'choir-music',
    name: 'Choir & Music Ministry',
    published: true,
    shortDescription:
      'Leading congregational worship through traditional CSI hymns, Tamil Christian lyrics, and seasonal choral cantatas.',
    introduction:
      'The Choir & Music Ministry of CSI St. John the Baptist Church, Coonoor leads congregational worship through hymns, lyrics, and choral arrangements. Bringing together singers and instrumentalists across age groups, the ministry enriches weekly Sunday services and major Christian festivals.',
    activities: [
      {
        title: 'Sunday Worship Leadership',
        description:
          'The parish choir leads traditional CSI hymns, Tamil Christian lyrics, and responsive liturgical singing during regular worship services.',
      },
      {
        title: 'Seasonal & Festival Services',
        description:
          'During Advent, Christmas, Lent, and Easter, the choir prepares special cantatas, candlelight services, and carol programs.',
      },
      {
        title: 'Youth & Congregational Involvement',
        description:
          'Alongside the main church choir, the Youth Fellowship and Sunday School contribute praise and worship songs, original releases, and special musical numbers during parish celebrations.',
      },
    ],
    coordinator: 'Mr. Wilfred & Mr. Prem Kelly',
    coordinatorRole: 'Choir & Music Ministry Coordinators',
    meetingSchedule: null,
    photos: [
      {
        src: '/images/ministries/choir/choir-group.jpg',
        alt: 'Choir & Music Ministry members of CSI St. John the Baptist Church, Coonoor',
        caption: 'CSI St. John the Baptist Church Choir',
      },
    ],
  },
  {
    id: 'outreach-social',
    name: 'Outreach & Social Activities',
    published: true,
    shortDescription:
      'Serving vulnerable neighbours through elder care, charity drives, and educational and family welfare across Coonoor.',
    introduction:
      "The Outreach & Social Activities of CSI St. John the Baptist Church, Coonoor focus on serving vulnerable neighbours and strengthening community bonds across Coonoor and the Nilgiris. Working alongside parish wings like the Women's Fellowship and Youth Fellowship, the congregation puts Christian compassion into practical action.",
    activities: [
      {
        title: 'Care for the Elderly & Sick',
        description:
          'Parish teams regularly visit homebound, elderly, and hospitalised members to offer prayer, comfort, and practical support.',
      },
      {
        title: 'Charity & Relief Drives',
        description:
          'The church organizes seasonal giving, food distribution, and essential supply drives to support underprivileged families in the local community.',
      },
      {
        title: 'Educational & Family Welfare',
        description:
          'Through parish collections and diocesan initiatives under the CSI Coimbatore Diocese, the church contributes toward student aid and welfare assistance for families facing hardship.',
      },
    ],
    coordinator: null,
    coordinatorRole: 'Outreach Coordinator',
    meetingSchedule: null,
    photos: [
      {
        src: '/images/ministries/sunday-school/sunday-school-01.jpg',
        alt: 'Parish fellowship at CSI St. John the Baptist Church, Coonoor',
      },
    ],
  },
  {
    id: 'prayer-intercessions',
    name: 'Prayer & Intercession Ministry',
    published: true,
    shortDescription:
      'Upholding the parish, neighbourhood, and wider world through Sunday intercessions, cottage meetings, and prayer vigils.',
    introduction:
      'The Prayer and Intercessions Ministry of CSI St. John the Baptist Church, Coonoor serves as the spiritual foundation of the parish. It brings members together to pray for the congregation, the local community, and the wider world.',
    activities: [
      {
        title: 'Congregational Intercessions',
        description:
          'During weekly Sunday worship, the church lifts up prayers for the nation, civic leaders, missionaries, the sick, and bereaved families.',
      },
      {
        title: 'Cottage & Area Prayer Meetings',
        description:
          'Parishioners gather in homes across different neighborhoods in Coonoor for regular fellowship, Scripture reading, and shared prayer.',
      },
      {
        title: 'Special Prayer Vigils',
        description:
          "Alongside the Women's Fellowship and Youth Fellowship, the church holds fasting prayers, Lenten devotionals, and dawn prayer services during key seasons of the Christian calendar.",
      },
    ],
    coordinator: null,
    coordinatorRole: 'Prayer Coordinator',
    meetingSchedule: null,
    photos: [],
  },
  {
    id: 'mens-fellowship',
    name: "Men's Fellowship",
    /** Heading noted in latest_details.docx; keep unpublished until description, coordinator, and photos are provided */
    published: false,
    shortDescription: '',
    introduction: '',
    activities: [],
    coordinator: null,
    coordinatorRole: "Men's Fellowship Coordinator",
    meetingSchedule: null,
    photos: [],
  },
];

export const ministries: Ministry[] = allMinistries.filter((m) => m.published);
