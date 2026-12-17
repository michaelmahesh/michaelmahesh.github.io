export interface NewsItem {
  when: string;
  tag: string;
  title: string;
  href: string;
}

// Newest first. Add a new item at the top whenever something is published.
export const news: NewsItem[] = [
  {
    when: 'Dec 2026',
    tag: 'New article',
    title: 'LearnHarness vs ChatGPT: How Students Can Use AI to Learn Better',
    href: '/insights/learnharness-vs-chatgpt-student-learning/',
  },
  {
    when: 'Sep 2026',
    tag: 'Journal · Q1',
    title: 'Rice leaf disease classification and severity identification using a Hybrid ResCNN, published in Scientific Reports',
    href: 'https://doi.org/10.1038/s41598-026-68755-5',
  },
  {
    when: '2026',
    tag: 'Journal · Q2',
    title: 'Deep Kronecker NasNet-based AB-M Tree model for efficient storage and retrieval using blockchain, published in Springer Nature',
    href: 'https://doi.org/10.1007/s40998-026-01236-7',
  },
  {
    when: '2025',
    tag: 'Journal · Q1',
    title: 'MICH-Net for steering angle prediction in ADAS, published in IEEE Transactions on Intelligent Transportation Systems',
    href: 'https://doi.org/10.1109/TITS.2025.3623324',
  },
];
