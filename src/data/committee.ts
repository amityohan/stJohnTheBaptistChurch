export interface CommitteeMemberRecord {
  id: string;
  imagePath: string;
  /** Original filename in commitieMemberImgs/ preserved for traceability */
  originalFile: string;
  /** Confirmed name — populate once verified by church administration */
  name: string | null;
  /** Confirmed designation — populate once verified by church administration */
  designation: string | null;
  displayOrder: number;
}

/**
 * Unidentified Pastorate Committee member portraits currently available.
 * IMPORTANT: Do not assign names or designations until formally confirmed by the church administration.
 * Only the 8 available photographs are listed; do not duplicate images to reach 11.
 */
export const committeeMembers: CommitteeMemberRecord[] = [
  {
    id: 'committee-member-01',
    imagePath: '/images/committee/committee-01.jpeg',
    originalFile: 'commitieMemberImgs/image3.jpeg',
    name: null,
    designation: null,
    displayOrder: 1,
  },
  {
    id: 'committee-member-02',
    imagePath: '/images/committee/committee-02.jpeg',
    originalFile: 'commitieMemberImgs/image4.jpeg',
    name: null,
    designation: null,
    displayOrder: 2,
  },
  {
    id: 'committee-member-03',
    imagePath: '/images/committee/committee-03.jpeg',
    originalFile: 'commitieMemberImgs/image5.jpeg',
    name: null,
    designation: null,
    displayOrder: 3,
  },
  {
    id: 'committee-member-04',
    imagePath: '/images/committee/committee-04.jpeg',
    originalFile: 'commitieMemberImgs/image6.jpeg',
    name: null,
    designation: null,
    displayOrder: 4,
  },
  {
    id: 'committee-member-05',
    imagePath: '/images/committee/committee-05.jpeg',
    originalFile: 'commitieMemberImgs/image7.jpeg',
    name: null,
    designation: null,
    displayOrder: 5,
  },
  {
    id: 'committee-member-06',
    imagePath: '/images/committee/committee-06.jpeg',
    originalFile: 'commitieMemberImgs/image8.jpeg',
    name: null,
    designation: null,
    displayOrder: 6,
  },
  {
    id: 'committee-member-07',
    imagePath: '/images/committee/committee-07.jpeg',
    originalFile: 'commitieMemberImgs/image9.jpeg',
    name: null,
    designation: null,
    displayOrder: 7,
  },
  {
    id: 'committee-member-08',
    imagePath: '/images/committee/committee-08.jpeg',
    originalFile: 'commitieMemberImgs/image10.jpeg',
    name: null,
    designation: null,
    displayOrder: 8,
  },
];
