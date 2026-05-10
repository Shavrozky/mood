import React from 'react';
import { isToday, parseISO } from 'date-fns';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import type { JournalEntry } from '../types';
import { MOOD_EMOJIS } from '../types';
import { Activity, BarChart2, Calendar, Target, Sparkles } from 'lucide-react';
import { JourneyBadges } from './JourneyBadges';
import { DailyStreak } from './DailyStreak';
import type { DailyStreakData } from '../hooks/useDailyStreak';

interface DashboardProps {
  entries: JournalEntry[];
  streak: DailyStreakData;
}

export const Dashboard: React.FC<DashboardProps> = ({ entries, streak }) => {
  const todayEntries = entries.filter(e => isToday(parseISO(e.date)));
  
  const moodCounts = entries.reduce((acc, entry) => {
    acc[entry.mood] = (acc[entry.mood] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  let mostFrequentMood = '-';
  let maxCount = 0;
  Object.entries(moodCounts).forEach(([mood, count]) => {
    if (count > maxCount) {
      maxCount = count;
      mostFrequentMood = mood;
    }
  });

  const latestEntryWithGoal = entries.find(e => e.goal.trim() !== '');
  const latestGoal = latestEntryWithGoal?.goal || 'Menunggu target Anda selanjutnya...';

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
    >
      <motion.div variants={itemVariants} className="glass-card p-6 flex flex-col justify-between relative overflow-hidden group">
        <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#588157]/5 rounded-full blur-xl group-hover:bg-[#588157]/10 transition-colors" />
        <div className="flex items-center gap-2 text-[#588157] mb-4 relative z-10">
          <Calendar size={18} />
          <span className="text-sm font-semibold tracking-wide uppercase">Hari Ini</span>
        </div>
        <div className="text-4xl md:text-5xl font-serif text-[#344e41] relative z-10">{todayEntries.length}</div>
      </motion.div>

      <motion.div variants={itemVariants} className="glass-card p-6 flex flex-col justify-between relative overflow-hidden group">
        <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#bc6c25]/5 rounded-full blur-xl group-hover:bg-[#bc6c25]/10 transition-colors" />
        <div className="flex items-center gap-2 text-[#bc6c25] mb-4 relative z-10">
          <BarChart2 size={18} />
          <span className="text-sm font-semibold tracking-wide uppercase">Total</span>
        </div>
        <div className="text-4xl md:text-5xl font-serif text-[#344e41] relative z-10">{entries.length}</div>
      </motion.div>

      <motion.div variants={itemVariants} className="glass-card p-6 flex flex-col justify-between relative overflow-hidden group">
        <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#3a5a40]/5 rounded-full blur-xl group-hover:bg-[#3a5a40]/10 transition-colors" />
        <div className="flex items-center gap-2 text-[#3a5a40] mb-4 relative z-10">
          <Activity size={18} />
          <span className="text-sm font-semibold tracking-wide uppercase">Sering</span>
        </div>
        <div className="text-2xl md:text-3xl font-serif text-[#344e41] flex items-center gap-3 relative z-10">
          {mostFrequentMood !== '-' ? (
            <>
              <span className="text-4xl drop-shadow-sm group-hover:scale-110 transition-transform">{MOOD_EMOJIS[mostFrequentMood as keyof typeof MOOD_EMOJIS]}</span>
              {mostFrequentMood}
            </>
          ) : (
            <span className="text-lg italic text-[#344e41]/50">Belum ada</span>
          )}
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="glass-card p-6 flex flex-col justify-between col-span-2 md:col-span-1 relative overflow-hidden group">
        <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-[#dda15e]/5 rounded-full blur-xl group-hover:bg-[#dda15e]/15 transition-colors" />
        <div className="flex items-center justify-between mb-4 relative z-10">
          <div className="flex items-center gap-2 text-[#dda15e]">
            <Target size={18} />
            <span className="text-sm font-semibold tracking-wide uppercase">Target</span>
          </div>
          <Sparkles size={16} className="text-[#dda15e]/50" />
        </div>
        <div className="text-base font-medium text-[#344e41] leading-relaxed relative z-10 italic">
          "{latestGoal}"
        </div>
      </motion.div>

      <DailyStreak streak={streak} />

      <div className="col-span-2 md:col-span-4 mt-4">
        <JourneyBadges entries={entries} streak={streak} />
      </div>
    </motion.div>
  );
};
