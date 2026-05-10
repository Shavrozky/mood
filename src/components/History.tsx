import React, { useState } from 'react';
import { format, parseISO } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
import type { JournalEntry, Mood } from '../types';
import { MOOD_COLORS, MOOD_EMOJIS } from '../types';
import { Trash2, Filter, BookOpen } from 'lucide-react';

interface HistoryProps {
  entries: JournalEntry[];
  onDelete: (id: string) => void;
}

export const History: React.FC<HistoryProps> = ({ entries, onDelete }) => {
  const [filter, setFilter] = useState<Mood | 'All'>('All');

  const filteredEntries = entries.filter(e => filter === 'All' || e.mood === filter);
  const moods: (Mood | 'All')[] = ['All', 'Happy', 'Calm', 'Excited', 'Tired', 'Anxious', 'Sad', 'Angry'];

  return (
    <div className="glass-card p-6 md:p-10 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#a3b18a]/10 rounded-bl-full pointer-events-none" />
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 relative z-10">
        <div className="flex items-center gap-3">
          <div className="bg-[#3a5a40]/10 p-2.5 rounded-2xl text-[#3a5a40] shadow-sm">
            <BookOpen size={24} />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-serif text-[#344e41] font-bold">Catatan Perjalanan</h2>
            <p className="text-[#588157] text-sm mt-1">Tinjau kembali catatan rasa dan pola keseharian Anda.</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3 overflow-x-auto pb-2 md:pb-0 scrollbar-hide w-full md:w-auto">
          <Filter size={18} className="text-[#588157] shrink-0" />
          <div className="flex gap-2">
            {moods.map(m => (
              <button
                key={m}
                onClick={() => setFilter(m)}
                className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all shadow-sm ${
                  filter === m 
                    ? 'bg-[#3a5a40] text-white' 
                    : 'bg-white/70 text-[#588157] hover:bg-white hover:text-[#3a5a40]'
                }`}
              >
                {m === 'All' ? 'Semua Catatan' : `${MOOD_EMOJIS[m]} ${m}`}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-4 relative z-10">
        <AnimatePresence mode="popLayout">
          {filteredEntries.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16 text-[#588157] italic bg-white/40 rounded-3xl border border-white/50"
            >
              Tidak ada catatan yang ditemukan untuk filter ini.
            </motion.div>
          ) : (
            filteredEntries.map(entry => (
              <motion.div 
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                key={entry.id} 
                className="bg-white/70 backdrop-blur-md rounded-2xl p-5 md:p-6 border border-white hover:shadow-md transition-all group flex flex-col md:flex-row gap-5"
              >
                <div className="flex-1 space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className={`px-3 py-1.5 rounded-full text-sm font-bold flex items-center gap-1.5 shadow-sm border ${MOOD_COLORS[entry.mood]}`}>
                      <span className="text-lg leading-none drop-shadow-sm">{MOOD_EMOJIS[entry.mood]}</span> 
                      {entry.mood}
                    </span>
                    <span className="text-sm font-semibold text-[#588157] bg-[#fdf8f6] px-3 py-1.5 rounded-md border border-[#eaddd7] shadow-sm">
                      {entry.activity}
                    </span>
                    <span className="text-xs font-medium text-[#588157]/80 ml-auto bg-white/50 px-3 py-1.5 rounded-full border border-white">
                      {format(parseISO(entry.date), 'd MMM yyyy • HH:mm')}
                    </span>
                  </div>
                  
                  {entry.note && (
                    <p className="text-[#344e41] text-base mt-3 font-serif italic border-l-4 border-[#a3b18a] bg-[#a3b18a]/5 pl-4 py-2 pr-4 rounded-r-lg">
                      "{entry.note}"
                    </p>
                  )}
                  
                  {entry.goal && (
                    <div className="text-sm font-semibold text-[#bc6c25] bg-[#dda15e]/15 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg mt-2 border border-[#dda15e]/20">
                      <span>🎯</span> Target: {entry.goal}
                    </div>
                  )}
                </div>
                
                <button
                  onClick={() => onDelete(entry.id)}
                  className="text-red-400 hover:text-red-600 hover:bg-red-50 p-3 rounded-xl transition-colors opacity-100 md:opacity-0 group-hover:opacity-100 self-end md:self-center shrink-0 border border-transparent hover:border-red-100"
                  title="Hapus Catatan"
                >
                  <Trash2 size={20} />
                </button>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
