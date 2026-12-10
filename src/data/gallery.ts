export type GalleryCategoryId =
  | 'all'
  | 'church-exterior'
  | 'church-interior'
  | 'church-history'
  | 'sunday-school'
  | 'youth-fellowship'
  | 'womens-fellowship'
  | 'choir'
  | 'outreach'
  | 'celebrations';

export interface GalleryCategory {
  id: GalleryCategoryId;
  label: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: Exclude<GalleryCategoryId, 'all'>;
  width: number;
  height: number;
}

export const galleryCategories: GalleryCategory[] = [
  { id: 'all', label: 'All Photographs' },
  { id: 'church-exterior', label: 'Church Exterior' },
  { id: 'church-interior', label: 'Church Interior' },
  { id: 'church-history', label: 'Church History' },
  { id: 'sunday-school', label: 'Sunday School' },
  { id: 'youth-fellowship', label: 'Youth Fellowship' },
  { id: 'womens-fellowship', label: "Women's Fellowship" },
  { id: 'choir', label: 'Choir' },
  { id: 'outreach', label: 'Outreach' },
  { id: 'celebrations', label: 'Celebrations & Events' },
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'sunday-school-01',
    src: '/images/ministries/sunday-school-01.jpg',
    alt: 'Sunday School children and teachers gathered at CSI St. John the Baptist Church, Coonoor',
    caption: 'Sunday School — Children and Teachers in Fellowship',
    category: 'sunday-school',
    width: 1600,
    height: 1204,
  },
  {
    id: 'sunday-school-02',
    src: '/images/ministries/sunday-school-02.jpg',
    alt: 'Sunday School students during a parish activity at CSI St. John the Baptist Church',
    caption: 'Sunday School — Parish Ministry Moment',
    category: 'sunday-school',
    width: 960,
    height: 1280,
  },
  {
    id: 'youth-fellowship-01',
    src: '/images/ministries/youth-fellowship-01.jpg',
    alt: 'Youth Fellowship members of CSI St. John the Baptist Church, Coonoor',
    caption: 'Youth Fellowship — Young Adults in Community',
    category: 'youth-fellowship',
    width: 1280,
    height: 960,
  },
  {
    id: 'youth-fellowship-02',
    src: '/images/ministries/youth-fellowship-02.jpg',
    alt: 'Youth Fellowship participating in worship and fellowship at CSI St. John the Baptist Church',
    caption: 'Youth Fellowship — Worship & Parish Gathering',
    category: 'youth-fellowship',
    width: 1280,
    height: 960,
  },
];
