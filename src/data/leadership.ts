import { getCommitteeMemberById } from './committee';

export interface DiocesanLeader {
  id: string;
  /** Populate only once the official full name and ecclesiastical title are confirmed */
  name: string | null;
  role: string;
  imagePath: string;
  imageAlt: string;
}

export interface LeaderProfile {
  id: string;
  name: string;
  designation: string;
  profile: string;
  imagePath: string;
  imageAlt: string;
}

export interface PresbyterWelcome {
  greeting: string;
  paragraphs: string[];
  closing: string;
  signOffRole: string;
  signOffName: string;
  signOffChurch: string;
}

export interface DiocesanCouncilMember {
  id: string;
  name: string;
  designation: string;
  imagePath: string;
  imageAlt: string;
}

export interface MinistryCoordinator {
  id: string;
  ministryId: string;
  role: string;
  name: string;
  summary: string;
}

/**
 * Diocesan Leadership (CSI Coimbatore Diocese).
 */
export const diocesanLeaders: DiocesanLeader[] = [
  {
    id: 'bishop-csi-coimbatore',
    name: 'Prince Calvin',
    role: 'Bishop, CSI Coimbatore Diocese',
    imagePath: '/images/leadership/bishop.webp',
    imageAlt: 'Prince Calvin, Bishop of the CSI Coimbatore Diocese',
  },
  {
    id: 'diocesan-chairman',
    name: 'Rev. John Moses Samuel',
    role: 'Diocesan Chairman',
    imagePath: '/images/leadership/diocesan-chairman.jpeg',
    imageAlt: 'Rev. John Moses Samuel, Diocesan Chairman, CSI Coimbatore Diocese',
  },
];

export const presbyter: LeaderProfile = {
  id: 'presbyter-in-charge',
  name: 'Rev. John Moses Samuel',
  designation: 'Presbyter of CSI St. John the Baptist Church, Coonoor',
  profile:
    "Rev. John Moses Samuel serves as Presbyter of CSI St. John the Baptist Church, Coonoor, and as Diocesan Chairman of the CSI Coimbatore Diocese. A theologian with doctoral studies in Missiology from United Theological College, Bangalore, and a former Bishop's Chaplain, he leads the parish's worship, pastoral care, and community ministries.",
  imagePath: '/images/leadership/presbyter/rev-john-moses-samuel.jpg',
  imageAlt:
    'Rev. John Moses Samuel, Presbyter of CSI St. John the Baptist Church, Coonoor',
};

export const presbyterWelcomeMessage: PresbyterWelcome = {
  greeting: 'Greetings to you in the precious name of our Lord and Saviour Jesus Christ!',
  paragraphs: [
    'It gives me immense joy to welcome you to St. John the Baptist Church, Coonoor. Our church is a place of faith, love, prayer, and fellowship, where we come together as one family to worship God and grow in His grace.',
    "May our church continue to be a place where everyone finds hope, peace, comfort, and the love of Christ. Let us walk together in faith, serve one another with love, and share God's blessings with the community.",
    'May the Lord Jesus Christ guide and bless our church and every family connected with it.',
  ],
  closing: 'With prayers and blessings,',
  signOffRole: 'Presbyter',
  signOffName: 'Rev. John Moses Samuel',
  signOffChurch: 'St. John the Baptist Church, Coonoor',
};

const secretaryRecord = getCommitteeMemberById('m-kristy-raj');
const treasurerRecord = getCommitteeMemberById('e-edward-dayamon-jeyanandh');
const stellaMaryRecord = getCommitteeMemberById('g-stella-mary');

/**
 * Office Bearers — reuse the underlying Pastorate Committee records and portraits.
 */
export const officeBearers: LeaderProfile[] = [
  {
    id: secretaryRecord.id,
    name: secretaryRecord.name,
    designation: secretaryRecord.designation,
    profile:
      "Hon. Secretary of CSI St. John the Baptist Church, Coonoor, oversees parish administration, coordinates Pastorate Committee initiatives, and supports the congregation's worship, outreach, and community life under the CSI Coimbatore Diocese.",
    imagePath: secretaryRecord.imagePath,
    imageAlt: secretaryRecord.imageAlt,
  },
  {
    id: treasurerRecord.id,
    name: treasurerRecord.name,
    designation: treasurerRecord.designation,
    profile:
      "Hon. Treasurer of CSI St. John the Baptist Church, Coonoor, oversees parish financial stewardship, manages church accounts and offerings, and supports the transparent administration of the congregation's ministries under the CSI Coimbatore Diocese.",
    imagePath: treasurerRecord.imagePath,
    imageAlt: treasurerRecord.imageAlt,
  },
];

export const pastorateCommitteeOverview = {
  totalMembers: 11,
  description:
    'Guided by our Presbyter-in-Charge, the 11-member Pastorate Committee of CSI St. John the Baptist Church, Coonoor, serves as the administrative and spiritual support team of our parish—working together to care for the congregation, maintain church life, and support every ministry under the CSI Coimbatore Diocese.',
};

/**
 * Diocesan Council representatives.
 * Reuses existing data records for Mrs. G. Stella Mary and Mr. E. Edward Dayamon Jeyanandh.
 * Note: Surname spelling discrepancy ("Jeyanandh" vs "Jeyanand") is documented in PENDING_CONTENT.md.
 */
export const diocesanCouncilMembers: DiocesanCouncilMember[] = [
  {
    id: 'b-gnanadhas',
    name: 'Mr. B. Gnanadhas',
    designation: 'Diocesan Council Member',
    imagePath: '/images/diocesan-council/b-gnanadhas.jpg',
    imageAlt: 'Mr. B. Gnanadhas, Diocesan Council Member',
  },
  {
    id: stellaMaryRecord.id,
    name: stellaMaryRecord.name,
    designation: 'Diocesan Council Member',
    imagePath: stellaMaryRecord.imagePath,
    imageAlt: `${stellaMaryRecord.name}, Diocesan Council Member`,
  },
  {
    id: treasurerRecord.id,
    name: treasurerRecord.name,
    designation: 'Diocesan Council Member',
    imagePath: treasurerRecord.imagePath,
    imageAlt: `${treasurerRecord.name}, Diocesan Council Member`,
  },
];

export const ministryCoordinators: MinistryCoordinator[] = [
  {
    id: 'coord-sunday-school',
    ministryId: 'sunday-school',
    role: 'Sunday School Superintendent / Coordinator',
    name: 'Mrs. Esther',
    summary: "Guides children's Christian education, Bible lessons, and seasonal VBS programs.",
  },
  {
    id: 'coord-youth',
    ministryId: 'youth-fellowship',
    role: 'Youth Fellowship Coordinator',
    name: 'Mr. Ashok',
    summary: 'Leads young adult gatherings, worship nights, and regional diocesan youth events.',
  },
  {
    id: 'coord-women',
    ministryId: 'womens-fellowship',
    role: "Women's Fellowship Coordinator",
    name: 'Mrs. Rachel Sam',
    summary: "Coordinates women's prayer meetings, home visits, and community welfare initiatives.",
  },
  {
    id: 'coord-choir',
    ministryId: 'choir-music',
    role: 'Choir & Music Ministry Coordinators',
    name: 'Mr. Wilfred & Mr. Prem Kelly',
    summary: 'Direct weekly liturgical singing, traditional hymns, and special festival music.',
  },
];
