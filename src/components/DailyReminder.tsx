import React, { useEffect, useState } from 'react';
import { isToday, parseISO } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Clock, Sunrise } from 'lucide-react';
import type { JournalEntry } from '../types';

const REMINDER_STORAGE_KEY = 'moodmap_daily_reminder_time';
const DEFAULT_REMINDER_TIME = '20:00';

interface DailyReminderProps {
  entries: JournalEntry[];
  onStartCheckIn: () => void;
}

const getMinutesFromTime = (time: string) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

const getStoredReminderTime = () => {
  return localStorage.getItem(REMINDER_STORAGE_KEY) || DEFAULT_REMINDER_TIME;
};

export const DailyReminder: React.FC<DailyReminderProps> = ({ entries, onStartCheckIn }) => {
  const [reminderTime, setReminderTime] = useState(getStoredReminderTime);
  const [now, setNow] = useState(() => new Date());
  const hasCheckedInToday = entries.some((entry) => isToday(parseISO(entry.date)));
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const reminderMinutes = getMinutesFromTime(reminderTime);
  const shouldShowReminder = !hasCheckedInToday && currentMinutes >= reminderMinutes;

  useEffect(() => {
    localStorage.setItem(REMINDER_STORAGE_KEY, reminderTime);
  }, [reminderTime]);

  useEffect(() => {
    const intervalId = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div className="space-y-4">
      <AnimatePresence>
        {shouldShowReminder && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="glass-card overflow-hidden border-[#dda15e]/40 bg-gradient-to-r from-[#fefae0]/95 via-white/90 to-[#dda15e]/20 p-5 md:p-6"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-4">
                <div className="rounded-2xl bg-[#dda15e]/20 p-3 text-[#bc6c25] shadow-sm">
                  <Sunrise size={26} />
                </div>
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#344e41]">Waktunya singgah sebentar</h2>
                  <p className="mt-1 text-sm leading-relaxed text-[#588157]">
                    Halo, penjelajah. Hari ini belum ada check-in. Luangkan satu menit untuk menyapa perasaan Anda dengan lembut.
                  </p>
                </div>
              </div>
              <button
                onClick={onStartCheckIn}
                className="inline-flex items-center justify-center rounded-full bg-[#bc6c25] px-5 py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-[#9b551b] hover:shadow-lg active:scale-95"
              >
                Check In Sekarang
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="glass-card p-5 md:p-6 relative overflow-hidden">
        <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#dda15e]/10 blur-2xl" />
        <div className="relative z-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <div className="rounded-2xl bg-[#588157]/15 p-3 text-[#3a5a40] shadow-sm">
              <Bell size={24} />
            </div>
            <div>
              <h2 className="text-lg font-serif font-bold text-[#344e41]">Daily Reminder</h2>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#588157]">
                Pilih jam pengingat harian. Semuanya tersimpan lokal di browser Anda, tanpa notifikasi eksternal dan tanpa mengirim data ke mana pun.
              </p>
              <p className="mt-2 text-sm font-semibold text-[#bc6c25]">
                {hasCheckedInToday ? 'Hari ini sudah check-in. Terima kasih sudah hadir untuk diri sendiri.' : 'Jika belum check-in pada waktunya, banner lembut akan muncul di aplikasi.'}
              </p>
            </div>
          </div>

          <label className="flex shrink-0 items-center gap-3 rounded-2xl border border-[#eaddd7] bg-white/75 px-4 py-3 shadow-sm">
            <Clock size={18} className="text-[#bc6c25]" />
            <span className="text-sm font-bold text-[#588157]">Jam</span>
            <input
              type="time"
              value={reminderTime}
              onChange={(event) => setReminderTime(event.target.value)}
              className="bg-transparent text-base font-bold text-[#344e41] outline-none"
              aria-label="Pilih jam daily reminder"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
