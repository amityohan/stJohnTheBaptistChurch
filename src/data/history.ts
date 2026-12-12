export interface TimelineMilestone {
  year: string;
  title: string;
  description: string;
  highlight?: boolean;
}

export interface HistorySection {
  id: string;
  heading: string;
  paragraphs: string[];
}

export const historyIntro =
  "Known for short as St. John's Church, and consecrated as St. John the Baptist's Church on Mount Road, Coonoor, the parish holds the second largest congregation of the Church of South India in the Nilgiris, following the Holy Trinity Pastorate in Ooty.";

export const historySections: HistorySection[] = [
  {
    id: 'origins',
    heading: 'Formation of the Tamil Congregation (1882–1886)',
    paragraphs: [
      "Like the Ooty Tamil congregation, St. John's congregation at Coonoor was formed at the initiative of the European congregation already based locally. Although there was already a small Tamil congregation of the Dutch (American) Reformed Mission (presently Wesley Church) at Coonoor, All Saints' Church—the English chaplaincy at Coonoor—desired to establish an Anglican Tamil Mission. It was entrusted to Rev. J. B. Trend of All Saints' Church to establish a Tamil congregation on 24 June 1882, with a small place rented at the Aloy Sait Compound for Sunday worship.",
      "In September 1883, the All Saints' Church Committee wrote to the Anglican Church Missionary Society (CMS) requesting a Tamil worker for Coonoor. Bishop Sargent, who oversaw CMS work in the then Madras Diocese, asked Rev. Muthu Nallathambi, the CMS Pastor at Ootacamund, to care for the Tamil work at Coonoor from January 1884. David Theophilus was appointed as the first catechist, and Rev. Nallathambi visited Coonoor every two months for Holy Communion services while All Saints' Church continued to support the congregation.",
      "As the congregation grew from 36 communicants to more than 60, worship moved from the rented house to All Saints' Church and subsequently to the Chaplain's house. John Isaac succeeded David Theophilus as catechist. Around this time, Alexander Allan Esq., who became a Lay Trustee of All Saints' Church in 1886, began taking dedicated initiatives to build up the Tamil congregation both spiritually and structurally.",
    ],
  },
  {
    id: 'consecration',
    heading: 'The Present Sanctuary & Early Growth (1892–1912)',
    paragraphs: [
      "Alexander Allan was instrumental in securing the present church site on Mount Road in 1892, by which time the communicant strength had grown beyond 150. Bishop Gell of Madras laid the foundation stone for the new church on 24 June 1893 (St. John the Baptist's Day), and the church was consecrated the following year on Saturday, 23 June 1894.",
      "From 1896, a full-fledged church committee assumed responsibility for the maintenance and growth of the parish, with Alexander Allan (d. 1926) serving as President and N. P. Francis (d. 1925), a senior member of the congregation, as Secretary. Growth was further strengthened by the outreach ministry of the Church Missionary Society's Zenana branch in Coonoor and neighbouring areas since 1890. Miss Ivy Wallinger, who had earlier pioneered school and outreach work in Nilgiri-Wynaad (Gudalur), established a school at Coonoor (on the present-day Lions Club School premises). In due course, seven schools became part of the CMS base at Coonoor, managed under the Church of England Zenana Mission (CEZM) and the Nilgiri Hindustani Mission. Miss I. R. Neill was the last of these women missionaries at Coonoor.",
      "The sanctuary's ambience was enriched when the chancel was beautified and notable stained glass panels imported from Italy adorned the altar. In 1912, the church was expanded with the addition of the Right Wing and the Vestry, built with support from All Saints' Church. Both All Saints' Church and St. George's Garrison Church at Wellington contributed periodically to St. John's Church at least until the 1920s.",
    ],
  },
  {
    id: 'mission-and-expansion',
    heading: 'Parsonage, Mission & Estate Ministry (1922–1950s)',
    paragraphs: [
      'In 1922, the Government Dispensary-cum-Assistant Surgeon\'s Office (old hospital quarters) adjacent to the church was sold to the Mission and converted into the parsonage. In the same year, a church bell imported from the United States was erected. The church was electrified in 1930, and the name-inscribed gate wall was constructed in the same year.',
      "During the first half of the twentieth century, St. John's Church made remarkable contributions to the evangelistic and social history of the Nilgiris. Night schools conducted in Alwarpet and Vannarapet welcomed many new believers. According to church records, St. John's Church undertook intensive pastoral and missionary ministry across 26 estates and plantations surrounding Coonoor town. By the 1950s, the parish and its satellite congregations recorded an impressive three-fold growth. Aruvankadu, Nonsuch, and Selas later attained the status of independent pastorates.",
      'Over its history, the church has been served by nineteen ministers, including two early European missionaries. Among its Indian ministers, Rev. D. S. Joseph and Rev. S. G. Maduranayagam each served the parish faithfully for seventeen years.',
    ],
  },
  {
    id: 'centenary-and-heritage',
    heading: 'Left Wing, Centenary Hall & Stewardship (1943–Present)',
    paragraphs: [
      'A "Jubilee Hall" was originally conceived as early as 1943 with a dedicated fund, which was later used in 1946 to construct a belfry and carry out repairs to the parsonage. In 1977, the Left Wing was added to the church building, and in 1978 the vision for a parish hall was renewed.',
      'The foundation stone for the Parish Hall was laid in 1991, and upon completion it was dedicated as the Centenary Hall on 1 May 1993. Additional amenities were added to the Parish Hall in 2006. Today, the Centenary Hall serves as a welcoming venue for pastorate activities, wedding receptions, and community functions.',
      'Although the church premises experienced considerable damage during the torrential rains and landslides of 2009, the congregation has steadfastly worked to safeguard and preserve this historic sanctuary that has faithfully served Christian worship and community life in Coonoor for well over a century.',
    ],
  },
];

export const timelineMilestones: TimelineMilestone[] = [
  {
    year: '1882',
    title: 'Formation of the Tamil Congregation',
    description:
      "On 24 June 1882, Rev. J. B. Trend of All Saints' Church established the Tamil congregation in Coonoor, meeting initially at a rented space in the Aloy Sait Compound.",
    highlight: true,
  },
  {
    year: '1892',
    title: 'Acquisition of the Present Church Site',
    description:
      'With communicants growing beyond 150, Lay Trustee Alexander Allan Esq. helped secure the present Mount Road site for the church.',
  },
  {
    year: '1893',
    title: 'Official Establishment & Laying of the Foundation Stone',
    description:
      "Officially established in 1893; Bishop Gell of Madras laid the foundation stone for the new church on 24 June 1893, St. John the Baptist's Day.",
    highlight: true,
  },
  {
    year: '1894',
    title: 'Consecration of the Church',
    description:
      "The newly built sanctuary was consecrated on Saturday, 23 June 1894 as St. John the Baptist's Church.",
    highlight: true,
  },
  {
    year: '1912',
    title: 'Expansion of the Church',
    description:
      "The Right Wing and Vestry were constructed with support from All Saints' Church, alongside the beautification of the chancel with stained glass panels imported from Italy.",
  },
  {
    year: '1922',
    title: 'Parsonage & Church Bell',
    description:
      'The adjacent old hospital quarters were acquired and converted into the church parsonage, and a church bell imported from the USA was installed.',
  },
  {
    year: '1930',
    title: 'Electrification & Gate Wall',
    description:
      'The church sanctuary was electrified and the name-inscribed gate wall was erected.',
  },
  {
    year: '1977',
    title: 'Addition of the Left Wing',
    description:
      'The Left Wing was added to accommodate the growing congregation.',
  },
  {
    year: '1993',
    title: 'Dedication of the Centenary Hall',
    description:
      'Following the foundation stone laid in 1991, the Parish Hall was completed and dedicated as the Centenary Hall on 1 May 1993.',
    highlight: true,
  },
  {
    year: '2006',
    title: 'Parish Hall Amenities',
    description:
      'Additional facilities and amenities were provided to the Centenary Parish Hall to serve church and community gatherings.',
  },
];

export const architecturalHighlights = [
  {
    title: 'Classic Hill-Station Stone Foundation',
    description:
      'Built in the traditional hill-station ecclesiastical style of the Nilgiris with a sturdy stone foundation and tranquil sanctuary proportions.',
  },
  {
    title: 'Italian Stained Glass Chancel',
    description:
      'The chancel and altar are adorned with notable stained glass panels imported from Italy, casting quiet, reverent light across the sanctuary.',
  },
  {
    title: 'Historic American Church Bell & Belfry',
    description:
      'A bell imported from the United States in 1922, housed in the belfry built in 1946, continues to anchor the church’s heritage.',
  },
  {
    title: 'Expanded Wings & Inscribed Gate Wall',
    description:
      'The Right Wing and Vestry (1912), the name-inscribed gate wall (1930), and the Left Wing (1977) reflect generations of congregational growth.',
  },
];

export const centenaryHallInfo = {
  title: 'The Centenary Hall',
  dedicatedDate: '1 May 1993',
  upgradedYear: '2006',
  summary:
    'Conceived decades earlier and realised with its foundation stone laid in 1991, the Centenary Hall was dedicated on 1 May 1993 and enhanced with additional amenities in 2006. It serves as a central gathering space for pastorate meetings, ministry fellowship, Youth and Sunday School celebrations, wedding receptions, and community functions.',
};
