import React from 'react';
import { format, parseISO } from 'date-fns';
import { motion } from 'framer-motion';
import { Flame, Footprints, Trophy } from 'lucide-react';
import type { DailyStreakData } from '../hooks/useDailyStreak';

interface DailyStreakProps {
  streak: DailyStreakData;
}

const getMotivation = (currentStreak: number) => {
  if (currentStreak === 0) {
    return 'Tidak apa-apa mulai lagi hari ini. Satu check-in kecil bisa menyalakan kembali perjalanan Anda.';
  }

  if (currentStreak === 1) {
    return 'Api perjalanan sudah menyala. Jaga ritme lembut ini lagi besok.';
  }

  if (currentStreak < 7) {
    return 'Mantap, langkah Anda mulai berurutan. Kebiasaan refleksi baru sedang tumbuh.';
  }

  return 'Luar biasa. Anda sedang menjaga kompas batin dengan konsisten dari hari ke hari.';
};

export const DailyStreak: React.FC<DailyStreakProps> = ({ streak }) => {
  const lastCheckInLabel = streak.lastCheckInDate
    ? format(parseISO(streak.lastCheckInDate), 'dd MMM yyyy')
    : 'Belum ada check-in';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="glass-card col-span-2 md:col-span-4 overflow-hidden border-[#dda15e]/30 bg-gradient-to-br from-white/90 via-[#fefae0]/80 to-[#dda15e]/20 p-5 md:p-7 relative"
    >
      <div className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-[#dda15e]/20 blur-3xl" />
      <div className="absolute -bottom-16 left-8 h-36 w-36 rounded-full bg-[#588157]/10 blur-3xl" />

      <div className="relative z-10 grid gap-5 lg:grid-cols-[1.2fr_1.8fr] lg:items-center">
        <div className="flex items-center gap-4">
          <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-[2rem] bg-[#bc6c25] text-white shadow-lg shadow-[#bc6c25]/20">
            <Flame size={38} className={streak.currentStreak > 0 ? 'animate-pulse' : 'opacity-70'} />
            <div className="absolute -bottom-2 -right-2 rounded-full border-4 border-[#fefae0] bg-white px-2 py-1 text-xs font-black text-[#bc6c25] shadow-sm">
              {streak.currentStreak}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#bc6c25]">Daily Streak</p>
            <h2 className="mt-1 text-2xl font-serif font-bold text-[#344e41] md:text-3xl">
              {streak.currentStreak} hari beruntun
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#588157]">
              {getMotivation(streak.currentStreak)}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/70 bg-white/65 p-4 shadow-sm backdrop-blur-sm">
            <div className="mb-2 flex items-center gap-2 text-[#bc6c25]">
              <Flame size={16} />
              <span className="text-xs font-bold uppercase tracking-wider">Saat Ini</span>
            </div>
            <div className="text-3xl font-serif font-bold text-[#344e41]">{streak.currentStreak}</div>
            <p className="text-xs text-[#588157]">hari aktif</p>
          </div>
          <div className="rounded-2xl border border-white/70 bg-white/65 p-4 shadow-sm backdrop-blur-sm">
            <div className="mb-2 flex items-center gap-2 text-[#dda15e]">
              <Trophy size={16} />
              <span className="text-xs font-bold uppercase tracking-wider">Terpanjang</span>
            </div>
            <div className="text-3xl font-serif font-bold text-[#344e41]">{streak.longestStreak}</div>
            <p className="text-xs text-[#588157]">rekor hari</p>
          </div>
          <div className="rounded-2xl border border-white/70 bg-white/65 p-4 shadow-sm backdrop-blur-sm">
            <div className="mb-2 flex items-center gap-2 text-[#588157]">
              <Footprints size={16} />
              <span className="text-xs font-bold uppercase tracking-wider">Terakhir</span>
            </div>
            <div className="text-lg font-serif font-bold text-[#344e41]">{lastCheckInLabel}</div>
            <p className="text-xs text-[#588157]">check-in terakhir</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
