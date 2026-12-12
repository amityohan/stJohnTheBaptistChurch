import { churchInfo } from './churchInfo';

export type GalleryCategoryId =
  | 'all'
  | 'church-exterior'
  | 'church-interior'
  | 'ministries'
  | 'worship'
  | 'history'
  | 'events';

export type GalleryItemCategory = Exclude<GalleryCategoryId, 'all'>;

export interface GalleryCategory {
  id: GalleryCategoryId;
  label: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  /** One or more categories this photograph belongs to; deduplicated in All Photos */
  categories: GalleryItemCategory[];
  /** Human-readable category or ministry label shown in the full-screen viewer */
  categoryLabel: string;
  /** Optional confirmed date — omit when unconfirmed */
  date?: string;
  displayOrder: number;
  featured?: boolean;
}

export const galleryCategories: GalleryCategory[] = [
  { id: 'all', label: 'All Photos' },
  { id: 'church-exterior', label: 'Church Exterior' },
  { id: 'church-interior', label: 'Church Interior' },
  { id: 'ministries', label: 'Ministries & Fellowships' },
  { id: 'worship', label: 'Worship & Services' },
  { id: 'history', label: 'History' },
  { id: 'events', label: 'Events & Celebrations' },
];

/**
 * Curated, centralized parish photography collection.
 * Ordered intentionally to weave architectural exterior, sanctuary interior,
 * ministries, and heritage photographs into a balanced editorial masonry flow.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: 'church-exterior-hero',
    src: churchInfo.photos.exterior[0].src,
    width: churchInfo.photos.exterior[0].width,
    height: churchInfo.photos.exterior[0].height,
    alt: churchInfo.photos.exterior[0].alt,
    caption: 'Church Exterior',
    categories: ['church-exterior'],
    categoryLabel: 'Church Exterior',
    displayOrder: 1,
    featured: true,
  },
  {
    id: 'church-interior-01',
    src: churchInfo.photos.interior[0].src,
    width: churchInfo.photos.interior[0].width,
    height: churchInfo.photos.interior[0].height,
    alt: churchInfo.photos.interior[0].alt,
    caption: 'Sanctuary & Chancel',
    categories: ['church-interior', 'worship'],
    categoryLabel: 'Church Interior',
    displayOrder: 2,
    featured: true,
  },
  {
    id: 'sunday-school-02',
    src: '/images/ministries/sunday-school/sunday-school-02.jpg',
    width: 960,
    height: 1280,
    alt: 'Sunday School students during a parish gathering at CSI St. John the Baptist Church, Coonoor',
    caption: 'Sunday School',
    categories: ['ministries'],
    categoryLabel: 'Ministries & Fellowships · Sunday School',
    displayOrder: 3,
  },
  {
    id: 'choir-group',
    src: '/images/ministries/choir/choir-group.jpg',
    width: 4096,
    height: 3072,
    alt: 'Choir and Music Ministry members of CSI St. John the Baptist Church, Coonoor',
    caption: 'Church Choir',
    categories: ['ministries', 'worship'],
    categoryLabel: 'Ministries & Fellowships · Choir',
    displayOrder: 4,
    featured: true,
  },
  {
    id: 'church-exterior-02',
    src: churchInfo.photos.exterior[1].src,
    width: churchInfo.photos.exterior[1].width,
    height: churchInfo.photos.exterior[1].height,
    alt: churchInfo.photos.exterior[1].alt,
    caption: 'Church Today',
    categories: ['church-exterior'],
    categoryLabel: 'Church Exterior',
    displayOrder: 5,
  },
  {
    id: 'womens-fellowship-02',
    src: '/images/ministries/womens-fellowship/womens-fellowship-02.jpg',
    width: 4010,
    height: 4096,
    alt: "Women's Fellowship members gathered in community at CSI St. John the Baptist Church, Coonoor",
    caption: "Women's Fellowship",
    categories: ['ministries'],
    categoryLabel: "Ministries & Fellowships · Women's Fellowship",
    displayOrder: 6,
  },
  {
    id: 'church-interior-02',
    src: churchInfo.photos.interior[1].src,
    width: churchInfo.photos.interior[1].width,
    height: churchInfo.photos.interior[1].height,
    alt: churchInfo.photos.interior[1].alt,
    caption: 'The Altar',
    categories: ['church-interior', 'worship'],
    categoryLabel: 'Church Interior · Worship & Services',
    displayOrder: 7,
  },
  {
    id: 'youth-fellowship-01',
    src: '/images/ministries/youth-fellowship/youth-fellowship-01.jpg',
    width: 1280,
    height: 960,
    alt: 'Youth Fellowship members of CSI St. John the Baptist Church, Coonoor',
    caption: 'Youth Fellowship',
    categories: ['ministries'],
    categoryLabel: 'Ministries & Fellowships · Youth Fellowship',
    displayOrder: 8,
  },
  {
    id: 'historical-church',
    src: churchInfo.photos.historical.src,
    width: churchInfo.photos.historical.width,
    height: churchInfo.photos.historical.height,
    alt: churchInfo.photos.historical.alt,
    caption: 'Historic Church',
    categories: ['history'],
    categoryLabel: 'History',
    displayOrder: 9,
    featured: true,
  },
  {
    id: 'church-interior-03',
    src: churchInfo.photos.interior[2].src,
    width: churchInfo.photos.interior[2].width,
    height: churchInfo.photos.interior[2].height,
    alt: churchInfo.photos.interior[2].alt,
    caption: 'Sanctuary Nave',
    categories: ['church-interior', 'worship'],
    categoryLabel: 'Church Interior',
    displayOrder: 10,
  },
  {
    id: 'sunday-school-01',
    src: '/images/ministries/sunday-school/sunday-school-01.jpg',
    width: 1600,
    height: 1204,
    alt: 'Sunday School children and teachers gathered at CSI St. John the Baptist Church, Coonoor',
    caption: 'Sunday School',
    categories: ['ministries'],
    categoryLabel: 'Ministries & Fellowships · Sunday School',
    displayOrder: 11,
  },
  {
    id: 'church-exterior-03',
    src: churchInfo.photos.exterior[2].src,
    width: churchInfo.photos.exterior[2].width,
    height: churchInfo.photos.exterior[2].height,
    alt: churchInfo.photos.exterior[2].alt,
    caption: 'Church Grounds',
    categories: ['church-exterior'],
    categoryLabel: 'Church Exterior',
    displayOrder: 12,
  },
  {
    id: 'womens-fellowship-01',
    src: '/images/ministries/womens-fellowship/womens-fellowship-01.jpg',
    width: 1280,
    height: 960,
    alt: "Women's Fellowship members at CSI St. John the Baptist Church, Coonoor",
    caption: "Women's Fellowship",
    categories: ['ministries'],
    categoryLabel: "Ministries & Fellowships · Women's Fellowship",
    displayOrder: 13,
  },
  {
    id: 'church-interior-04',
    src: churchInfo.photos.interior[3].src,
    width: churchInfo.photos.interior[3].width,
    height: churchInfo.photos.interior[3].height,
    alt: churchInfo.photos.interior[3].alt,
    caption: 'Church Interior',
    categories: ['church-interior', 'worship'],
    categoryLabel: 'Church Interior',
    displayOrder: 14,
  },
  {
    id: 'youth-fellowship-02',
    src: '/images/ministries/youth-fellowship/youth-fellowship-02.jpg',
    width: 1280,
    height: 960,
    alt: 'Youth Fellowship participating in worship and fellowship at CSI St. John the Baptist Church',
    caption: 'Youth Fellowship',
    categories: ['ministries'],
    categoryLabel: 'Ministries & Fellowships · Youth Fellowship',
    displayOrder: 15,
  },
];

export const throughTheYearsPhotos = {
  historical: {
    id: 'through-years-historical',
    src: churchInfo.photos.historical.src,
    width: churchInfo.photos.historical.width,
    height: churchInfo.photos.historical.height,
    alt: churchInfo.photos.historical.alt,
    caption: 'A glimpse of our historic church.',
    categories: ['history'] as GalleryItemCategory[],
    categoryLabel: 'Through the Years · History',
    displayOrder: 1,
  },
  present: {
    id: 'through-years-present',
    src: churchInfo.photos.exterior[1].src,
    width: churchInfo.photos.exterior[1].width,
    height: churchInfo.photos.exterior[1].height,
    alt: churchInfo.photos.exterior[1].alt,
    caption: 'Our church today.',
    categories: ['church-exterior'] as GalleryItemCategory[],
    categoryLabel: 'Through the Years · Present Day',
    displayOrder: 2,
  },
};
