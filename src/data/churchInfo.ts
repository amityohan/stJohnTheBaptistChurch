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

export interface ChurchInfo {
  name: string;
  shortName: string;
  tamilName: string;
  denomination: string;
  diocese: string;
  locationShort: string;
  /** Official church logo path once received from church administration */
  logoPath: string | null;
  /** Official year of establishment once confirmed by church administration */
  establishedYear: string | null;
  /** High-resolution exterior photograph of the church once received */
  heroImagePath: string | null;
  heroImageAlt: string;
  welcomeStatement: string;
  briefIntroduction: string;
  address: ChurchAddress;
  contact: {
    /** Official church phone number once confirmed */
    phone: string | null;
    /** Official church email address once confirmed */
    email: string | null;
    /** Official church office working hours once confirmed */
    officeHours: string | null;
  };
  social: SocialLinks;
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
  tamilName: 'CSI புனித யோவான் ஸ்நானகர் ஆலயம்',
  denomination: 'Church of South India (CSI)',
  diocese: 'Coimbatore Diocese',
  locationShort: 'Coonoor, Tamil Nadu',
  logoPath: null,
  establishedYear: null,
  heroImagePath: null,
  heroImageAlt: 'CSI St. John the Baptist Church, Mount Road, Coonoor',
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
    phone: null,
    email: null,
    officeHours: null,
  },
  social: {
    googleMaps: {
      label: 'C.S.I St. John The Baptist Church, Coonoor',
      url: 'https://share.google/GvWDiJyc5x8jX4Mss',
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
};
