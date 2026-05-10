import { useEffect, useMemo } from 'react';
import { differenceInCalendarDays, format, parseISO, startOfDay } from 'date-fns';
import type { JournalEntry } from '../types';

const STREAK_STORAGE_KEY = 'moodmap_daily_streak';

export interface DailyStreakData {
  currentStreak: number;
  longestStreak: number;
  lastCheckInDate: string | null;
  updatedAt: string | null;
}

const emptyStreak: DailyStreakData = {
  currentStreak: 0,
  longestStreak: 0,
  lastCheckInDate: null,
  updatedAt: null
};

const getEntryDays = (entries: JournalEntry[]) => {
  return Array.from(new Set(entries.map((entry) => format(parseISO(entry.date), 'yyyy-MM-dd')))).sort();
};

const calculateStreak = (entries: JournalEntry[]): DailyStreakData => {
  const entryDays = getEntryDays(entries);
  if (entryDays.length === 0) {
    return { ...emptyStreak, updatedAt: new Date().toISOString() };
  }

  let longestStreak = 1;
  let runLength = 1;

  for (let i = 1; i < entryDays.length; i++) {
    const previousDay = parseISO(entryDays[i - 1]);
    const currentDay = parseISO(entryDays[i]);

    if (differenceInCalendarDays(currentDay, previousDay) === 1) {
      runLength += 1;
    } else {
      runLength = 1;
    }

    longestStreak = Math.max(longestStreak, runLength);
  }

  const lastCheckInDate = entryDays[entryDays.length - 1];
  const today = startOfDay(new Date());
  const latestDay = parseISO(lastCheckInDate);
  const daysSinceLastCheckIn = differenceInCalendarDays(today, latestDay);
  let currentStreak = 0;

  if (daysSinceLastCheckIn <= 1) {
    currentStreak = 1;

    for (let i = entryDays.length - 2; i >= 0; i--) {
      const nextDay = parseISO(entryDays[i + 1]);
      const currentDay = parseISO(entryDays[i]);

      if (differenceInCalendarDays(nextDay, currentDay) !== 1) break;
      currentStreak += 1;
    }
  }

  return {
    currentStreak,
    longestStreak,
    lastCheckInDate,
    updatedAt: new Date().toISOString()
  };
};

export const useDailyStreak = (entries: JournalEntry[]) => {
  const streak = useMemo(() => calculateStreak(entries), [entries]);

  useEffect(() => {
    if (entries.length === 0) {
      localStorage.removeItem(STREAK_STORAGE_KEY);
      return;
    }

    localStorage.setItem(STREAK_STORAGE_KEY, JSON.stringify(streak));
  }, [entries.length, streak]);

  return streak;
};
