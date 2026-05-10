import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import type { JournalEntry } from '../types';
import { MOOD_EMOJIS } from '../types';
import { format, parseISO } from 'date-fns';
import { Compass } from 'lucide-react';

interface MoodMapProps {
  entries: JournalEntry[];
}

export const MoodMap: React.FC<MoodMapProps> = ({ entries }) => {
  const entriesByMood = useMemo(() => {
    const grouped: Record<string, JournalEntry[]> = {
      Happy: [], Calm: [], Excited: [],
      Tired: [], Anxious: [], Sad: [], Angry: []
    };
    entries.forEach(e => {
      if (grouped[e.mood]) {
        grouped[e.mood].push(e);
      }
    });
    return grouped;
  }, [entries]);

  const islands = [
    { mood: 'Happy', shape: 'island-shape-1', size: 'col-span-2 row-span-2 h-64 md:h-80', topColor: 'bg-[#ffd166]', bg: 'bg-[#ffd166]/30', border: 'border-[#ffd166]/50' },
    { mood: 'Calm', shape: 'island-shape-6', size: 'col-span-1 row-span-2 h-64 md:h-80', topColor: 'bg-[#06d6a0]', bg: 'bg-[#06d6a0]/30', border: 'border-[#06d6a0]/50' },
    { mood: 'Excited', shape: 'island-shape-3', size: 'col-span-1 row-span-1 h-32 md:h-40', topColor: 'bg-[#ef476f]', bg: 'bg-[#ef476f]/30', border: 'border-[#ef476f]/50' },
    { mood: 'Tired', shape: 'island-shape-7', size: 'col-span-1 row-span-1 h-32 md:h-40', topColor: 'bg-[#118ab2]', bg: 'bg-[#118ab2]/30', border: 'border-[#118ab2]/50' },
    { mood: 'Anxious', shape: 'island-shape-5', size: 'col-span-1 row-span-1 h-32 md:h-40', topColor: 'bg-[#073b4c]', bg: 'bg-[#073b4c]/30', border: 'border-[#073b4c]/50' },
    { mood: 'Sad', shape: 'island-shape-4', size: 'col-span-1 row-span-1 h-32 md:h-40', topColor: 'bg-[#8e9aaf]', bg: 'bg-[#8e9aaf]/30', border: 'border-[#8e9aaf]/50' },
    { mood: 'Angry', shape: 'island-shape-2', size: 'col-span-1 row-span-1 h-32 md:h-40', topColor: 'bg-[#d90429]', bg: 'bg-[#d90429]/30', border: 'border-[#d90429]/50' },
  ];

  if (entries.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="glass-card p-12 md:p-24 text-center border-dashed border-2 border-[#a3b18a]/50 relative overflow-hidden flex flex-col items-center justify-center min-h-[50vh]"
      >
        <div className="absolute inset-0 map-lines opacity-50 pointer-events-none" />
        <Compass size={64} className="text-[#dda15e] opacity-50 mb-6" />
        <h3 className="text-2xl font-serif text-[#344e41] mb-2 relative z-10">Ruang Rasa Masih Kosong</h3>
        <p className="text-[#588157] max-w-md relative z-10">
          Catat mood pertama Anda untuk mulai membentuk peta rasa yang personal dan mudah dibaca.
        </p>
      </motion.div>
    );
  }

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const islandVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { type: "spring", bounce: 0.4 } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 relative"
    >
      <div className="absolute inset-0 map-lines opacity-20 pointer-events-none -z-10" />
      
      {islands.map((island) => {
        const islandEntries = entriesByMood[island.mood];
        const hasEntries = islandEntries.length > 0;
        
        return (
          <motion.div 
            variants={islandVariants}
            key={island.mood} 
            className={`${island.size} relative group transition-transform duration-500 hover:scale-[1.02] ${!hasEntries ? 'opacity-40 grayscale-[50%]' : ''}`}
          >
            {/* The Island Base */}
            <div className={`absolute inset-0 ${island.bg} ${island.shape} shadow-lg border-[3px] ${island.border} transition-all duration-300 group-hover:shadow-xl`}>
              <div className="absolute inset-0 bg-white/20 mix-blend-overlay rounded-[inherit]" />
            </div>
            
            {/* The Island Top (Elevation) */}
            <div className={`absolute inset-3 ${island.topColor} ${island.shape} opacity-60 shadow-inner mix-blend-multiply`}></div>
            
            {/* Content Container */}
            <div className="absolute inset-0 p-4 flex flex-col justify-center items-center text-center">
              <h3 className="text-xl font-serif font-bold text-[#344e41] bg-white/80 backdrop-blur-md px-4 py-1.5 rounded-full mb-3 shadow-sm border border-white flex items-center gap-2">
                <span className="drop-shadow-sm">{MOOD_EMOJIS[island.mood as keyof typeof MOOD_EMOJIS]}</span> 
                {island.mood}
              </h3>
              
              <div className="flex flex-wrap justify-center gap-1.5 max-h-[60%] overflow-y-auto px-2">
                {islandEntries.slice(0, 15).map((entry, i) => (
                  <motion.div 
                    initial={{ y: -10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: i * 0.05 + 0.5, type: 'spring' }}
                    key={entry.id} 
                    className="w-3.5 h-3.5 md:w-4 md:h-4 rounded-full bg-white shadow-md border-2 border-[#344e41]/30 group-hover:animate-bounce cursor-help"
                    style={{ animationDuration: '2s', animationDelay: `${i * 0.1}s` }}
                    title={`${format(parseISO(entry.date), 'MMM d')}: ${entry.activity}`}
                  />
                ))}
                {islandEntries.length > 15 && (
                  <div className="w-5 h-5 rounded-full bg-white/80 backdrop-blur-sm border border-[#344e41]/20 flex items-center justify-center text-[9px] font-bold text-[#344e41] shadow-sm">
                    +{islandEntries.length - 15}
                  </div>
                )}
                {!hasEntries && (
                  <span className="text-xs text-[#344e41]/60 italic font-medium bg-white/40 px-3 py-1 rounded-full border border-white/40">Belum terisi</span>
                )}
              </div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
};
