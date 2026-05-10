import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import type { JournalEntry } from '../types';
import { MOOD_EMOJIS } from '../types';
import { format, parseISO } from 'date-fns';
import { Plane, Stamp, MapPin } from 'lucide-react';

interface MoodPassportProps {
  entries: JournalEntry[];
}

export const MoodPassport: React.FC<MoodPassportProps> = ({ entries }) => {
  const sortedEntries = useMemo(() => {
    return [...entries].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [entries]);

  const getStampColor = (mood: string) => {
    switch (mood) {
      case 'Happy': return 'border-[#e63946] text-[#e63946]';
      case 'Calm': return 'border-[#2a9d8f] text-[#2a9d8f]';
      case 'Excited': return 'border-[#f4a261] text-[#f4a261]';
      case 'Tired': return 'border-[#6c757d] text-[#6c757d]';
      case 'Anxious': return 'border-[#5a189a] text-[#5a189a]';
      case 'Sad': return 'border-[#3f37c9] text-[#3f37c9]';
      case 'Angry': return 'border-[#9d0208] text-[#9d0208]';
      default: return 'border-[#588157] text-[#588157]';
    }
  };

  const getStampBg = (mood: string) => {
    switch (mood) {
      case 'Happy': return 'bg-[#e63946]/5';
      case 'Calm': return 'bg-[#2a9d8f]/5';
      case 'Excited': return 'bg-[#f4a261]/5';
      case 'Tired': return 'bg-[#6c757d]/5';
      case 'Anxious': return 'bg-[#5a189a]/5';
      case 'Sad': return 'bg-[#3f37c9]/5';
      case 'Angry': return 'bg-[#9d0208]/5';
      default: return 'bg-[#588157]/5';
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const stampVariants: Variants = {
    hidden: { opacity: 0, scale: 1.5, rotate: -30 },
    visible: (custom: number) => ({ 
      opacity: 0.85, 
      scale: 1, 
      rotate: custom, 
      transition: { type: "spring", stiffness: 100, bounce: 0.4 } 
    })
  };

  if (entries.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="glass-card p-12 md:p-24 text-center border-dashed border-2 border-[#a3b18a]/50 relative overflow-hidden flex flex-col items-center justify-center min-h-[50vh]"
      >
        <div className="absolute inset-0 bg-[#3a5a40]/5 map-lines pointer-events-none" />
        <Plane size={64} className="text-[#dda15e] opacity-50 mb-6" />
        <h3 className="text-2xl font-serif text-[#344e41] mb-2 relative z-10">Paspor Rasa Kosong</h3>
        <p className="text-[#588157] max-w-md relative z-10">
          Perjalanan rasa Anda belum dimulai. Log mood pertama untuk mendapatkan cap stempel pertama di RuangRasa.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-[#bc6c25]/15 p-2.5 rounded-2xl text-[#bc6c25]">
          <Stamp size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-serif text-[#344e41] font-bold">Paspor Rasa</h2>
          <p className="text-[#588157] text-sm">Koleksi stempel dari setiap check-in dan persinggahan emosi Anda.</p>
        </div>
      </div>

      <div className="bg-[#fdfbf7] rounded-3xl p-8 md:p-12 shadow-inner border-[8px] md:border-[12px] border-[#344e41] relative overflow-hidden min-h-[60vh]">
        {/* Passport inner styling */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#bc6c25] to-transparent pointer-events-none" />
        
        {/* Watermark */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none flex flex-col items-center select-none">
          <Plane size={240} className="text-[#344e41]" />
          <div className="text-5xl font-serif font-bold tracking-[0.3em] mt-4 text-[#344e41]">RUANGRASA</div>
        </div>

        {/* Binding of the passport (spine) */}
        <div className="absolute left-0 top-0 bottom-0 w-8 md:w-12 bg-gradient-to-r from-black/20 to-transparent pointer-events-none" />
        <div className="absolute left-2 top-0 bottom-0 w-[1px] bg-white/20 pointer-events-none" />

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 flex flex-wrap gap-8 md:gap-12 justify-center items-center py-6"
        >
          {sortedEntries.map((entry, i) => {
            // Pseudo-random rotation between -20 and 20 degrees based on index to look organically stamped
            const rotation = ((i * 137.5) % 40) - 20;
            
            return (
              <motion.div
                key={entry.id}
                custom={rotation}
                variants={stampVariants}
                className={`relative w-36 h-36 rounded-full border-4 ${getStampColor(entry.mood)} ${getStampBg(entry.mood)} flex flex-col items-center justify-center p-2 mix-blend-multiply transition-transform hover:scale-105 cursor-pointer group`}
                style={{
                  boxShadow: 'inset 0 0 10px rgba(0,0,0,0.05)',
                }}
                title={entry.note || `Check-in on ${format(parseISO(entry.date), 'PP')}`}
              >
                {/* Outer decorative dashed circle */}
                <div className={`absolute inset-1 rounded-full border-[3px] border-dashed ${getStampColor(entry.mood)} opacity-60`} />
                
                {/* Content */}
                <div className="flex flex-col items-center text-center relative z-10">
                  <div className="text-3xl mb-1 filter drop-shadow-sm group-hover:scale-110 transition-transform">
                    {MOOD_EMOJIS[entry.mood as keyof typeof MOOD_EMOJIS]}
                  </div>
                  <div className="text-[11px] font-bold uppercase tracking-widest leading-tight">
                    {entry.mood}
                  </div>
                  <div className="text-[10px] font-medium opacity-80 mt-1 flex items-center justify-center gap-1">
                    <MapPin size={10} />
                    {entry.activity}
                  </div>
                  <div className="text-[10px] font-bold mt-2 pt-1 border-t-[1.5px] border-current w-24 text-center opacity-90">
                    {format(parseISO(entry.date), 'dd MMM yyyy')}
                  </div>
                </div>
                
                {/* Stamp distressed overlay texture */}
                <div className="absolute inset-0 bg-white/20 rounded-full opacity-50 mix-blend-overlay pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, transparent 20%, #fff 20%, #fff 80%, transparent 80%, transparent)', backgroundSize: '4px 4px' }} />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};
