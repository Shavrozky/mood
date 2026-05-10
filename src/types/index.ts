export type Mood = 'Happy' | 'Calm' | 'Tired' | 'Sad' | 'Angry' | 'Anxious' | 'Excited';
export type Activity = 'Study' | 'Work' | 'Family' | 'Friends' | 'Health' | 'Finance' | 'Hobby';

export interface JournalEntry {
  id: string;
  date: string; // ISO string
  mood: Mood;
  note: string;
  activity: Activity;
  goal: string;
}

export const MOOD_COLORS: Record<Mood, string> = {
  Happy: 'bg-yellow-400 text-yellow-900 border-yellow-200',
  Calm: 'bg-emerald-300 text-emerald-900 border-emerald-200',
  Tired: 'bg-slate-300 text-slate-900 border-slate-200',
  Sad: 'bg-blue-300 text-blue-900 border-blue-200',
  Angry: 'bg-red-400 text-red-900 border-red-200',
  Anxious: 'bg-purple-300 text-purple-900 border-purple-200',
  Excited: 'bg-orange-400 text-orange-900 border-orange-200',
};

export const MOOD_EMOJIS: Record<Mood, string> = {
  Happy: '😊',
  Calm: '😌',
  Tired: '🥱',
  Sad: '😢',
  Angry: '😡',
  Anxious: '😟',
  Excited: '🤩',
};
