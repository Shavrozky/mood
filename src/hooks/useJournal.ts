import { useState, useEffect } from 'react';
import type { JournalEntry } from '../types';
import { subDays } from 'date-fns';
import { v4 as uuidv4 } from 'uuid';

export const useJournal = () => {
  const [entries, setEntries] = useState<JournalEntry[]>(() => {
    const saved = localStorage.getItem('moodmap_entries');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse entries from local storage', e);
      }
    }
    return [];
  });

  useEffect(() => {
    if (entries.length === 0) {
      localStorage.removeItem('moodmap_entries');
      return;
    }

    localStorage.setItem('moodmap_entries', JSON.stringify(entries));
  }, [entries]);

  const addEntry = (entry: JournalEntry) => {
    setEntries(prev => [entry, ...prev]);
  };

  const deleteEntry = (id: string) => {
    setEntries(prev => prev.filter(e => e.id !== id));
  };

  const clearAll = () => {
    setEntries([]);
  };

  const addDemoData = () => {
    const demoEntries: JournalEntry[] = [
      {
        id: uuidv4(),
        date: new Date().toISOString(), // Today
        mood: 'Calm',
        note: 'Feeling grounded today. Managed to finish all my tasks without rushing.',
        activity: 'Work',
        goal: 'Read for 20 minutes before bed'
      },
      {
        id: uuidv4(),
        date: subDays(new Date(), 1).toISOString(), // 1 day ago
        mood: 'Happy',
        note: 'Had a wonderful dinner with friends! The food was amazing.',
        activity: 'Friends',
        goal: 'Drink more water tomorrow'
      },
      {
        id: uuidv4(),
        date: subDays(new Date(), 2).toISOString(), // 2 days ago
        mood: 'Tired',
        note: 'Long day at the office. Just want to sleep.',
        activity: 'Work',
        goal: 'Sleep 8 hours'
      },
      {
        id: uuidv4(),
        date: subDays(new Date(), 3).toISOString(), // 3 days ago
        mood: 'Excited',
        note: 'Started learning a new framework. It looks very promising!',
        activity: 'Study',
        goal: 'Complete the tutorial'
      },
      {
        id: uuidv4(),
        date: subDays(new Date(), 4).toISOString(), // 4 days ago
        mood: 'Anxious',
        note: 'Worried about the upcoming deadline. Need to focus.',
        activity: 'Work',
        goal: 'Finish the presentation draft'
      },
      {
        id: uuidv4(),
        date: subDays(new Date(), 5).toISOString(), // 5 days ago
        mood: 'Calm',
        note: 'A quiet Sunday morning. Enjoyed my coffee while reading.',
        activity: 'Hobby',
        goal: 'Meal prep for the week'
      },
      {
        id: uuidv4(),
        date: subDays(new Date(), 6).toISOString(), // 6 days ago
        mood: 'Happy',
        note: 'Great workout session today. Feeling energized.',
        activity: 'Health',
        goal: 'Stretch for 10 mins'
      }
    ];

    setEntries(prev => [...demoEntries, ...prev]);
  };

  return { entries, addEntry, deleteEntry, clearAll, addDemoData };
};
