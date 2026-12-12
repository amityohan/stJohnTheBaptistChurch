export interface CommitteeMemberRecord {
  id: string;
  name: string;
  designation: string;
  imagePath: string;
  imageAlt: string;
  displayOrder: number;
}

/**
 * Canonical records for the 11-member Pastorate Committee from latest_details.docx,
 * preserved in the exact order supplied by the church administration.
 * Secretary (Mr. M. Kristy Raj) and Treasurer (Mr. E. Edward Dayamon Jeyanandh)
 * are shared with Office Bearers and Diocesan Council records without duplication.
 */
export const committeeMembers: CommitteeMemberRecord[] = [
  {
    id: 'm-kristy-raj',
    name: 'Mr. M. Kristy Raj',
    designation: 'Hon. Secretary',
    imagePath: '/images/committee/m-kristy-raj.jpg',
    imageAlt: 'Mr. M. Kristy Raj, Hon. Secretary, CSI St. John the Baptist Church, Coonoor',
    displayOrder: 1,
  },
  {
    id: 'e-edward-dayamon-jeyanandh',
    name: 'Mr. E. Edward Dayamon Jeyanandh',
    designation: 'Hon. Treasurer',
    imagePath: '/images/committee/e-edward-dayamon-jeyanandh.jpg',
    imageAlt:
      'Mr. E. Edward Dayamon Jeyanandh, Hon. Treasurer, CSI St. John the Baptist Church, Coonoor',
    displayOrder: 2,
  },
  {
    id: 'g-stella-mary',
    name: 'Mrs. G. Stella Mary',
    designation: 'Pastorate Committee Member',
    imagePath: '/images/committee/g-stella-mary.jpg',
    imageAlt: 'Mrs. G. Stella Mary, Pastorate Committee Member',
    displayOrder: 3,
  },
  {
    id: 'a-pushpa-latha',
    name: 'Mrs. A. Pushpa Latha',
    designation: 'Pastorate Committee Member',
    imagePath: '/images/committee/a-pushpa-latha.jpg',
    imageAlt: 'Mrs. A. Pushpa Latha, Pastorate Committee Member',
    displayOrder: 4,
  },
  {
    id: 'g-gipson-prem-kumar',
    name: 'Mr. G. Gipson Prem Kumar',
    designation: 'Pastorate Committee Member',
    imagePath: '/images/committee/g-gipson-prem-kumar.jpg',
    imageAlt: 'Mr. G. Gipson Prem Kumar, Pastorate Committee Member',
    displayOrder: 5,
  },
  {
    id: 'r-arulanandham',
    name: 'Mr. R. Arulanandham',
    designation: 'Pastorate Committee Member',
    imagePath: '/images/committee/r-arulanandham.jpg',
    imageAlt: 'Mr. R. Arulanandham, Pastorate Committee Member',
    displayOrder: 6,
  },
  {
    id: 'c-gipson',
    name: 'Mr. C. Gipson',
    designation: 'Pastorate Committee Member',
    imagePath: '/images/committee/c-gipson.jpg',
    imageAlt: 'Mr. C. Gipson, Pastorate Committee Member',
    displayOrder: 7,
  },
  {
    id: 'g-jackson-denish',
    name: 'Mr. G. Jackson Denish',
    designation: 'Pastorate Committee Member',
    imagePath: '/images/committee/g-jackson-denish.jpg',
    imageAlt: 'Mr. G. Jackson Denish, Pastorate Committee Member',
    displayOrder: 8,
  },
  {
    id: 'n-y-sunderraj',
    name: 'Mr. N. Y. Sunderraj',
    designation: 'Pastorate Committee Member',
    imagePath: '/images/committee/n-y-sunderraj.jpg',
    imageAlt: 'Mr. N. Y. Sunderraj, Pastorate Committee Member',
    displayOrder: 9,
  },
  {
    id: 'r-kavindra',
    name: 'Mr. R. Kavindra',
    designation: 'Pastorate Committee Member',
    imagePath: '/images/committee/r-kavindra.jpg',
    imageAlt: 'Mr. R. Kavindra, Pastorate Committee Member',
    displayOrder: 10,
  },
  {
    id: 's-t-mathew',
    name: 'Mr. S. T. Mathew',
    designation: 'Pastorate Committee Member',
    imagePath: '/images/committee/s-t-mathew.jpg',
    imageAlt: 'Mr. S. T. Mathew, Pastorate Committee Member',
    displayOrder: 11,
  },
];

export function getCommitteeMemberById(id: string): CommitteeMemberRecord {
  const found = committeeMembers.find((member) => member.id === id);
  if (!found) {
    throw new Error(`Committee member record not found: ${id}`);
  }
  return found;
}
