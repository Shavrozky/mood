import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import type { JournalEntry } from '../types';
import { format, parseISO, differenceInDays } from 'date-fns';
import { Star, CalendarDays, Award, Scale, Heart, Shield, Lock, Flame } from 'lucide-react';
import type { DailyStreakData } from '../hooks/useDailyStreak';

interface JourneyBadgesProps {
  entries: JournalEntry[];
  streak: DailyStreakData;
}

export const JourneyBadges: React.FC<JourneyBadgesProps> = ({ entries, streak }) => {
  const badges = useMemo(() => {
    // 1. First Check-in
    const hasFirstCheckIn = entries.length >= 1;
    
    // 2. 3 Days of Reflection
    const uniqueDays = new Set(entries.map(e => format(parseISO(e.date), 'yyyy-MM-dd'))).size;
    const has3Days = uniqueDays >= 3;
    
    // 3. 7 Mood Entries
    const has7Entries = entries.length >= 7;
    
    // 4. Balanced Week
    const last7DaysEntries = entries.filter(e => differenceInDays(new Date(), parseISO(e.date)) <= 7);
    const uniqueMoodsInWeek = new Set(last7DaysEntries.map(e => e.mood)).size;
    const hasBalancedWeek = uniqueMoodsInWeek >= 3;
    
    // 5. Self Care Explorer
    const hasSelfCare = entries.some(e => e.activity === 'Health' || e.activity === 'Hobby');
    
    // 6. Brave Journaler
    const hasBraveJournaling = entries.some(e => 
      ['Sad', 'Angry', 'Anxious'].includes(e.mood) && e.note.trim().length > 10
    );

    // 7. Daily Streak Keeper
    const hasDailyStreak = streak.longestStreak >= 3;

    return [
      {
        id: 'first-checkin',
        title: 'Penjelajah Pemula',
        description: 'Mencatat mood pertama Anda.',
        icon: Star,
        color: 'text-[#dda15e]',
        bg: 'bg-[#dda15e]/15',
        border: 'border-[#dda15e]/30',
        unlocked: hasFirstCheckIn
      },
      {
        id: 'three-days',
        title: 'Konsistensi 3 Hari',
        description: 'Mencatat jurnal selama 3 hari berbeda.',
        icon: CalendarDays,
        color: 'text-[#2a9d8f]',
        bg: 'bg-[#2a9d8f]/15',
        border: 'border-[#2a9d8f]/30',
        unlocked: has3Days
      },
      {
        id: 'seven-entries',
        title: 'Kolektor Emosi',
        description: 'Berhasil mengumpulkan total 7 catatan.',
        icon: Award,
        color: 'text-[#e63946]',
        bg: 'bg-[#e63946]/15',
        border: 'border-[#e63946]/30',
        unlocked: has7Entries
      },
      {
        id: 'balanced-week',
        title: 'Minggu Seimbang',
        description: 'Merasakan 3+ emosi berbeda dalam seminggu.',
        icon: Scale,
        color: 'text-[#f4a261]',
        bg: 'bg-[#f4a261]/15',
        border: 'border-[#f4a261]/30',
        unlocked: hasBalancedWeek
      },
      {
        id: 'self-care',
        title: 'Eksplorasi Diri',
        description: 'Meluangkan waktu untuk Kesehatan atau Hobi.',
        icon: Heart,
        color: 'text-[#e07a5f]',
        bg: 'bg-[#e07a5f]/15',
        border: 'border-[#e07a5f]/30',
        unlocked: hasSelfCare
      },
      {
        id: 'brave',
        title: 'Jurnal Pemberani',
        description: 'Berani menulis jurnal di saat sedih/marah.',
        icon: Shield,
        color: 'text-[#3d5a80]',
        bg: 'bg-[#3d5a80]/15',
        border: 'border-[#3d5a80]/30',
        unlocked: hasBraveJournaling
      },
      {
        id: 'daily-streak',
        title: 'Penjaga Api Harian',
        description: 'Menjaga check-in selama 3 hari beruntun.',
        icon: Flame,
        color: 'text-[#bc6c25]',
        bg: 'bg-[#bc6c25]/15',
        border: 'border-[#bc6c25]/30',
        unlocked: hasDailyStreak
      }
    ];
  }, [entries, streak.longestStreak]);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const badgeVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8, y: 10 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <div className="mt-12">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-[#588157]/15 p-2.5 rounded-2xl text-[#3a5a40]">
          <Award size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-serif text-[#344e41] font-bold">Pencapaian Perjalanan</h2>
          <p className="text-[#588157] text-sm">Lencana yang Anda kumpulkan sepanjang eksplorasi.</p>
        </div>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"
      >
        {badges.map((badge) => {
          const Icon = badge.icon;
          
          if (badge.unlocked) {
            return (
              <motion.div 
                key={badge.id}
                variants={badgeVariants}
                className={`glass-card p-5 border flex items-start gap-4 ${badge.bg} ${badge.border} hover:scale-[1.02] transition-transform`}
              >
                <div className={`p-3 rounded-2xl bg-white/60 shadow-sm ${badge.color}`}>
                  <Icon size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-[#344e41] mb-1 leading-tight">{badge.title}</h3>
                  <p className="text-xs text-[#588157] leading-relaxed">{badge.description}</p>
                </div>
              </motion.div>
            );
          }

          // Locked state
          return (
            <motion.div 
              key={badge.id}
              variants={badgeVariants}
              className="glass-card p-5 border border-white/40 bg-white/20 flex items-start gap-4 opacity-70 grayscale-[0.5]"
            >
              <div className="p-3 rounded-2xl bg-black/5 shadow-inner text-gray-400 relative">
                <Icon size={24} className="opacity-30" />
                <Lock size={12} className="absolute bottom-2 right-2 text-gray-500" />
              </div>
              <div>
                <h3 className="font-bold text-gray-600 mb-1 leading-tight">{badge.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{badge.description}</p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};
