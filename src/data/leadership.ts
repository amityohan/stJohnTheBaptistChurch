export interface LeaderProfile {
  id: string;
  name: string;
  designation: string;
  profile: string;
  imagePath: string | null;
  imageAlt: string;
  /** Reserved for Presbyter's personal welcome message once provided */
  welcomeMessage?: string | null;
}

export interface MinistryCoordinator {
  id: string;
  ministryId: string;
  role: string;
  name: string;
  summary: string;
}

export const presbyter: LeaderProfile = {
  id: 'presbyter-in-charge',
  name: 'Rev. John Moses Samuel',
  designation: 'Presbyter-in-Charge (Pastor)',
  profile:
    "Rev. John Moses Samuel, Presbyter-in-Charge of CSI St. John the Baptist Church, Coonoor, is a theologian with doctoral studies in Missiology from United Theological College, Bangalore, and a former Bishop's Chaplain in the CSI Coimbatore Diocese who leads the parish's worship, pastoral care, and community ministries.",
  imagePath: '/images/leadership/rev-john-moses-samuel.jpg',
  imageAlt: 'Rev. John Moses Samuel, Presbyter-in-Charge of CSI St. John the Baptist Church, Coonoor',
  welcomeMessage: null,
};

export const officeBearers: LeaderProfile[] = [
  {
    id: 'church-secretary',
    name: 'Mr. Christy Raj',
    designation: 'Pastorate Committee Secretary',
    profile:
      "Pastorate Committee Secretary of CSI St. John the Baptist Church, Coonoor, oversees parish administration, coordinates Pastorate Committee initiatives, and supports the congregation's worship, outreach, and community life under the CSI Coimbatore Diocese.",
    imagePath: null,
    imageAlt: 'Mr. Christy Raj, Pastorate Committee Secretary',
  },
  {
    id: 'church-treasurer',
    name: 'Mr. Edward Jeya Anandh',
    designation: 'Pastorate Committee Treasurer',
    profile:
      "Pastorate Committee Treasurer of CSI St. John the Baptist Church, Coonoor, oversees parish financial stewardship, manages church accounts and offerings, and supports the transparent administration of the congregation's ministries under the CSI Coimbatore Diocese.",
    imagePath: null,
    imageAlt: 'Mr. Edward Jeya Anandh, Pastorate Committee Treasurer',
  },
];

export const pastorateCommitteeOverview = {
  totalMembers: 11,
  description:
    'Guided by our Presbyter-in-Charge, the 11-member Pastorate Committee of CSI St. John the Baptist Church, Coonoor, serves as the administrative and spiritual support team of our parish—working together to care for the congregation, maintain church life, and support every ministry under the CSI Coimbatore Diocese.',
};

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
