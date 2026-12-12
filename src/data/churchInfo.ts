export interface NavItem {
  label: string;
  path: string;
}

export interface ChurchAddress {
  churchName: string;
  line1: string;
  city: string;
  district: string;
  state: string;
  postalCode: string;
  country: string;
  formatted: string;
}

export interface OfficeHours {
  morning: string;
  afternoon: string;
}

export interface SocialLinks {
  googleMaps: {
    label: string;
    url: string;
  };
  facebook: {
    label: string;
    handle: string;
    url: string;
  };
  youtube: {
    label: string;
    url: string;
  };
}

export interface ChurchPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface ChurchInfo {
  name: string;
  shortName: string;
  tamilName: string;
  denomination: string;
  diocese: string;
  locationShort: string;
  logoPath: string;
  dioceseLogoPath: string;
  /** Official confirmed year of establishment */
  establishedYear: number;
  heroImagePath: string;
  heroImageAlt: string;
  welcomeStatement: string;
  briefIntroduction: string;
  address: ChurchAddress;
  contact: {
    phone: string;
    phoneInternational: string;
    phoneHref: string;
    /** Official church email address once confirmed */
    email: string | null;
    officeHours: OfficeHours;
  };
  social: SocialLinks;
  photos: {
    exterior: ChurchPhoto[];
    interior: ChurchPhoto[];
    historical: ChurchPhoto;
  };
}

export const navigationLinks: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Worship & Services', path: '/worship' },
  { label: 'Ministries', path: '/ministries' },
  { label: 'Leadership', path: '/leadership' },
  { label: 'Events', path: '/events' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact Us', path: '/contact' },
];

export const churchInfo: ChurchInfo = {
  name: 'CSI St. John the Baptist Church',
  shortName: "St. John's Church, Coonoor",
  tamilName: 'C.S.I தூய யோவான் ஸ்நானன் ஆலயம், குன்னூர்',
  denomination: 'Church of South India (CSI)',
  diocese: 'Coimbatore Diocese',
  locationShort: 'Coonoor, The Nilgiris, Tamil Nadu',
  logoPath: '/images/branding/church-logo.jpeg',
  dioceseLogoPath: '/images/branding/diocese-logo.jpeg',
  establishedYear: 1893,
  heroImagePath: '/images/church/exterior/church-exterior-hero.jpg',
  heroImageAlt:
    'CSI St. John the Baptist Church in Coonoor featuring its yellow heritage facade, red roof, bell tower, and the Nilgiri hills in the background',
  welcomeStatement:
    'A historic sanctuary of worship, fellowship, and Christian service in the hills of Coonoor—welcoming parishioners, neighbours, and visitors in the love of Christ.',
  briefIntroduction:
    'As part of the Church of South India (CSI) under the Coimbatore Diocese, CSI St. John the Baptist Church serves as a central place of worship and community gathering in the Nilgiris hill town. Nestled near the heart of Coonoor on Mount Road, the church features classic hill-station architecture with a stone foundation and a peaceful sanctuary that welcomes both local parishioners and visitors.',
  address: {
    churchName: 'CSI St. John the Baptist Church',
    line1: 'Mount Road, Kumaran Nagar',
    city: 'Coonoor',
    district: 'The Nilgiris District',
    state: 'Tamil Nadu',
    postalCode: '643102',
    country: 'India',
    formatted:
      'CSI St. John the Baptist Church, Mount Road, Kumaran Nagar, Coonoor, The Nilgiris District, Tamil Nadu – 643102, India.',
  },
  contact: {
    phone: '0423-2961323',
    phoneInternational: '+91 423 2961323',
    phoneHref: 'tel:+914232961323',
    email: null,
    officeHours: {
      morning: '10:00 AM – 1:00 PM',
      afternoon: '2:00 PM – 5:00 PM',
    },
  },
  social: {
    googleMaps: {
      label: 'C.S.I St. John The Baptist Church, Coonoor',
      url: 'https://maps.app.goo.gl/KSiaPawiW4KMbY3i6',
    },
    facebook: {
      label: 'St. John the Baptist Church Coonoor',
      handle: '@stjohnscnr',
      url: 'https://www.facebook.com/stjohnscnr/',
    },
    youtube: {
      label: 'C.S.I St. John the Baptist Church',
      url: 'https://youtube.com/@c.s.ist.johnthebaptistchur446?si=rYX51ja2MAd9niQF',
    },
  },
  photos: {
    exterior: [
      {
        id: 'church-exterior-hero',
        src: '/images/church/exterior/church-exterior-hero.jpg',
        alt: 'CSI St. John the Baptist Church in Coonoor with its yellow facade, red roof, bell tower, and Nilgiri mountains in the background',
        caption: 'CSI St. John the Baptist Church — Exterior View & Bell Tower',
        width: 1280,
        height: 654,
      },
      {
        id: 'church-exterior-02',
        src: '/images/church/exterior/church-exterior-02.jpg',
        alt: 'Present-day exterior view of CSI St. John the Baptist Church, Mount Road, Coonoor',
        caption: 'Present-day view of St. John the Baptist Church',
        width: 1280,
        height: 960,
      },
      {
        id: 'church-exterior-03',
        src: '/images/church/exterior/church-exterior-03.jpg',
        alt: 'Sanctuary exterior and grounds of CSI St. John the Baptist Church in Coonoor, The Nilgiris',
        caption: 'CSI St. John the Baptist Church — Sanctuary & Grounds',
        width: 4096,
        height: 3072,
      },
    ],
    interior: [
      {
        id: 'church-interior-01',
        src: '/images/church/interior/church-interior-01.jpg',
        alt: 'Interior sanctuary and altar of CSI St. John the Baptist Church, Coonoor',
        caption: 'Sanctuary Interior & Chancel',
        width: 4160,
        height: 3120,
      },
      {
        id: 'church-interior-02',
        src: '/images/church/interior/church-interior-02.jpg',
        alt: 'Altar and stained glass view inside CSI St. John the Baptist Church, Coonoor',
        caption: 'The Altar & Chancel',
        width: 1280,
        height: 960,
      },
      {
        id: 'church-interior-03',
        src: '/images/church/interior/church-interior-03.jpg',
        alt: 'Nave and congregation seating inside CSI St. John the Baptist Church, Coonoor',
        caption: 'Worship Nave & Sanctuary Architecture',
        width: 4160,
        height: 3120,
      },
      {
        id: 'church-interior-04',
        src: '/images/church/interior/church-interior-04.jpg',
        alt: 'Sanctuary interior perspective at CSI St. John the Baptist Church, Coonoor',
        caption: 'Inside St. John the Baptist Church',
        width: 4160,
        height: 3120,
      },
    ],
    historical: {
      id: 'historical-church',
      src: '/images/history/historical-church.jpg',
      alt: 'Historical photograph of St. John the Baptist Church, Coonoor showing its earlier white exterior and tiled roofing',
      caption: 'Historical view of St. John the Baptist Church',
      width: 1024,
      height: 584,
    },
  },
};

export function getChurchAgeYears(referenceYear: number = new Date().getFullYear()): number {
  return Math.max(0, referenceYear - churchInfo.establishedYear);
}
