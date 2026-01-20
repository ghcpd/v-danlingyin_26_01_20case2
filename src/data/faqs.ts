export type FAQ = {
  id: number;
  question: string;
  answer: string;
};

export const faqs: FAQ[] = [
  {
    id: 1,
    question: 'How does the FAQ Knowledge Base work?',
    answer:
      'It is a single-page interface. Click any question to reveal its answer. Only one item stays open at a time.',
  },
  {
    id: 2,
    question: 'Can more than one answer be open simultaneously?',
    answer: 'No. Opening another question will automatically collapse the previously open answer.',
  },
  {
    id: 3,
    question: 'How do I close an open answer?',
    answer: 'Click the same question again to collapse it and return the list to its compact state.',
  },
  {
    id: 4,
    question: 'Is any data loaded from a server?',
    answer: 'All FAQ data is stored directly in the code. No network calls are needed to use the app.',
  },
  {
    id: 5,
    question: 'What devices are supported?',
    answer: 'The layout is responsive, so it works on desktops, tablets, and phones without extra setup.',
  },
];
