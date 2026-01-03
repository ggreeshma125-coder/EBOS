import type { MoodLog, JournalEntry } from '@/lib/types';

const now = new Date();

// Function to create a date in the past
const daysAgo = (days: number) => new Date(now.getTime() - days * 24 * 60 * 60 * 1000);

export const initialMoods: MoodLog[] = [
  { id: '1', date: daysAgo(4), emotion: 'Joy', intensity: 4, note: 'Had a great morning walk.' },
  { id: '2', date: daysAgo(3), emotion: 'Neutral', intensity: 3, note: 'A regular workday.' },
  { id: '3', date: daysAgo(2), emotion: 'Sadness', intensity: 2, note: 'Missing my family.' },
  { id: '4', date: daysAgo(1), emotion: 'Excitement', intensity: 5, note: 'Starting a new project!' },
];

export const initialJournalEntries: JournalEntry[] = [
  { id: '1', date: daysAgo(2), title: 'Feeling a bit down', content: 'Today felt a little heavy. I think I\'m just homesick. It comes in waves. Writing it down helps to acknowledge it.' },
  { id: '2', date: daysAgo(1), title: 'New Beginnings', content: 'Kicking off the new project at work has me buzzing with ideas. I feel a surge of creative energy and optimism. I want to channel this into something amazing.' },
];
