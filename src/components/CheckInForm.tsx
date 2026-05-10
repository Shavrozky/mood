import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import type { Activity, JournalEntry, Mood } from '../types';
import { MOOD_EMOJIS } from '../types';
import { Send, Sparkles } from 'lucide-react';

interface CheckInFormProps {
  onAddEntry: (entry: JournalEntry) => void;
}

const MOODS: Mood[] = ['Happy', 'Calm', 'Excited', 'Tired', 'Anxious', 'Sad', 'Angry'];
const ACTIVITIES: Activity[] = ['Work', 'Study', 'Health', 'Finance', 'Family', 'Friends', 'Hobby'];

export const CheckInForm: React.FC<CheckInFormProps> = ({ onAddEntry }) => {
  const [mood, setMood] = useState<Mood | null>(null);
  const [note, setNote] = useState('');
  const [activity, setActivity] = useState<Activity | null>(null);
  const [goal, setGoal] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mood || !activity) return;

    const newEntry: JournalEntry = {
      id: uuidv4(),
      date: new Date().toISOString(),
      mood,
      note,
      activity,
      goal,
    };

    onAddEntry(newEntry);
    
    setMood(null);
    setNote('');
    setActivity(null);
    setGoal('');
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut', staggerChildren: 0.1 } }
  };

  const childVariants: Variants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="glass-card p-6 md:p-10 relative overflow-hidden h-full"
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#dda15e]/10 to-transparent rounded-bl-full pointer-events-none" />
      
      <div className="flex items-center gap-3 mb-8 relative z-10">
        <div className="bg-[#dda15e]/20 p-2.5 rounded-2xl text-[#bc6c25] shadow-sm">
          <Sparkles size={24} />
        </div>
        <div>
          <h2 className="text-2xl md:text-3xl font-serif text-[#344e41] font-bold">Bagaimana perasaanmu?</h2>
          <p className="text-[#588157] text-sm mt-1">Ambil jeda sebentar untuk menamai rasa yang hadir hari ini.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
        {/* Mood Selection */}
        <motion.div variants={childVariants} className="space-y-4">
          <label className="block text-sm font-semibold tracking-wide uppercase text-[#588157]">1. Pilih Mood</label>
          <div className="grid grid-cols-4 md:grid-cols-7 gap-3">
            {MOODS.map(m => {
              const isSelected = mood === m;
              return (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  key={m}
                  type="button"
                  onClick={() => setMood(m)}
                  className={`relative flex flex-col items-center justify-center p-3 rounded-3xl border-2 transition-all duration-300 overflow-hidden ${
                    isSelected 
                      ? 'border-[#dda15e] bg-[#dda15e]/15 shadow-inner' 
                      : 'border-transparent bg-white/50 hover:bg-white'
                  }`}
                >
                  <AnimatePresence>
                    {isSelected && (
                      <motion.div
                        layoutId="mood-bg"
                        className="absolute inset-0 bg-[#dda15e]/10 z-0"
                        initial={false}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                  </AnimatePresence>
                  <span className="text-3xl mb-2 relative z-10 drop-shadow-sm">{MOOD_EMOJIS[m]}</span>
                  <span className={`text-xs font-semibold relative z-10 ${isSelected ? 'text-[#bc6c25]' : 'text-[#344e41]'}`}>{m}</span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Activity Selection */}
        <motion.div variants={childVariants} className="space-y-4">
          <label className="block text-sm font-semibold tracking-wide uppercase text-[#588157]">2. Fokus Utama</label>
          <div className="flex flex-wrap gap-2.5">
            {ACTIVITIES.map(a => {
              const isSelected = activity === a;
              return (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  key={a}
                  type="button"
                  onClick={() => setActivity(a)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border-2 ${
                    isSelected 
                      ? 'bg-[#3a5a40] border-[#3a5a40] text-white shadow-md' 
                      : 'bg-white/60 border-white text-[#588157] hover:bg-white hover:text-[#3a5a40]'
                  }`}
                >
                  {a}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Note */}
        <motion.div variants={childVariants} className="space-y-4">
          <label className="block text-sm font-semibold tracking-wide uppercase text-[#588157]">3. Catatan Jurnal (Opsional)</label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Apa yang sedang Anda pikirkan?"
            className="w-full bg-white/60 border-2 border-white focus:border-[#a3b18a] focus:ring-0 rounded-2xl p-4 text-[#344e41] placeholder:text-[#3a5a40]/40 transition-all resize-none h-28 font-serif shadow-inner"
          />
        </motion.div>

        {/* Goal */}
        <motion.div variants={childVariants} className="space-y-4">
          <label className="block text-sm font-semibold tracking-wide uppercase text-[#588157]">4. Target Besok</label>
          <input
            type="text"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder="Contoh: Olahraga 30 menit, Membaca 10 halaman..."
            className="w-full bg-white/60 border-2 border-white focus:border-[#a3b18a] focus:ring-0 rounded-2xl px-4 py-3.5 text-[#344e41] placeholder:text-[#3a5a40]/40 transition-all shadow-inner"
          />
        </motion.div>

        <motion.div variants={childVariants} className="pt-2">
          <motion.button
            whileHover={mood && activity ? { scale: 1.02 } : {}}
            whileTap={mood && activity ? { scale: 0.98 } : {}}
            type="submit"
            disabled={!mood || !activity}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#bc6c25] to-[#dda15e] text-white font-bold text-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_8px_20px_rgba(221,161,94,0.3)] hover:shadow-[0_12px_25px_rgba(221,161,94,0.4)]"
          >
            <span>Simpan Ruang Rasa</span>
            <Send size={20} className="ml-1" />
          </motion.button>
        </motion.div>
      </form>
    </motion.div>
  );
};
