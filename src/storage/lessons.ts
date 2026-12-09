
export type LessonInfo = {
  id: string;
  number: number;
  topic: string;
  title: string;
  symbol: string;
  minutes: number;
};

export const lessons: LessonInfo[] = [
  {
    id: 'color',
    number: 1,
    topic: 'Color',
    title: 'Teoría del color',
    symbol: '🎨',
    minutes: 5,
  },
];
