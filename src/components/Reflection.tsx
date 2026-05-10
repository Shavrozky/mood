import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import type { JournalEntry } from '../types';
import { MOOD_EMOJIS } from '../types';
import { Lightbulb, Compass, BookOpen, Sparkles, Loader2, RefreshCw, Printer } from 'lucide-react';
import { WeeklyReport } from './WeeklyReport';

interface ReflectionProps {
  entries: JournalEntry[];
  isWidget?: boolean;
}

export const Reflection: React.FC<ReflectionProps> = ({ entries, isWidget = false }) => {
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showReport, setShowReport] = useState(false);

  if (entries.length === 0) {
    return (
      <div className={`glass-card ${isWidget ? 'p-6 h-full flex items-center justify-center' : 'p-8 md:p-12 text-center'} bg-gradient-to-br from-white/80 to-[#eaddd7]/40 relative overflow-hidden`}>
        <div className="absolute inset-0 bg-[#3a5a40]/5 map-lines pointer-events-none" />
        <div className="relative z-10 text-center flex flex-col items-center">
          <BookOpen size={48} className="text-[#a3b18a] mb-4 opacity-50" />
          <h3 className="text-xl font-serif text-[#344e41] mb-2">Belum Ada Catatan</h3>
          <p className="text-[#588157] text-sm md:text-base max-w-sm">Isi jurnal mood Anda selama beberapa hari untuk mendapatkan wawasan personal tentang perjalanan Anda.</p>
        </div>
      </div>
    );
  }

  // Very simple rule-based generation (Fallback)
  const last7Days = entries.slice(0, 7);
  
  const moodCounts = last7Days.reduce((acc, entry) => {
    acc[entry.mood] = (acc[entry.mood] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  let primaryMood = '-';
  let maxCount = 0;
  Object.entries(moodCounts).forEach(([mood, count]) => {
    if (count > maxCount) {
      maxCount = count;
      primaryMood = mood;
    }
  });

  const getSuggestions = (mood: string): string[] => {
    switch(mood) {
      case 'Tired':
      case 'Anxious':
        return [
          'Coba lakukan 10 menit latihan pernapasan sebelum tidur.',
          'Pertimbangkan untuk menetapkan batas waktu kerja/belajar yang ketat.',
          'Luangkan waktu untuk berjalan singkat di alam atau tempat yang tenang akhir pekan ini.'
        ];
      case 'Sad':
      case 'Angry':
        return [
          'Tulis tiga hal yang Anda syukuri setiap pagi.',
          'Hubungi teman dekat atau anggota keluarga untuk mengobrol santai.',
          'Lakukan hobi kreatif atau sesuatu yang membawa kegembiraan.'
        ];
      case 'Happy':
      case 'Excited':
        return [
          'Salurkan energi positif Anda ke dalam proyek atau tujuan baru.',
          'Bagikan suasana hati baik Anda dengan melakukan sesuatu yang baik untuk orang lain.',
          'Terus pertahankan rutinitas Anda saat ini, ini bekerja dengan baik!'
        ];
      default: // Calm
        return [
          'Pertahankan keseimbangan Anda dengan melanjutkan kebiasaan saat ini.',
          'Jelajahi aktivitas santai baru seperti membaca genre yang berbeda.',
          'Gunakan periode tenang ini untuk merencanakan masa depan tanpa tekanan.'
        ];
    }
  };

  const getReflectionText = (mood: string) => {
    if (mood === 'Happy' || mood === 'Excited') {
      return "Akhir-akhir ini Anda merasa cukup positif! Ini adalah waktu yang tepat untuk memanfaatkan energi ini guna membangun kebiasaan baik.";
    } else if (mood === 'Tired' || mood === 'Anxious') {
      return "Tampaknya Anda telah melewati minggu yang melelahkan. Ingatlah bahwa istirahat sama pentingnya dengan produktivitas; ruang batin Anda juga butuh waktu untuk pulih.";
    } else if (mood === 'Sad' || mood === 'Angry') {
      return "Sepertinya ini adalah periode yang menantang. Bersikaplah lembut pada diri sendiri dan beri diri Anda ruang untuk memproses emosi ini, seperti pasang surutnya lautan.";
    } else {
      return "Anda mempertahankan ketenangan yang stabil. Stabilitas ini adalah fondasi yang baik untuk membaca pola rasa dengan lebih jernih.";
    }
  };

  const generateAIInsight = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/insight', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ entries: last7Days })
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Terjadi kesalahan saat mengambil wawasan AI');
      }
      
      setAiInsight(data.insight);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'Gagal memuat AI Insight. Menampilkan analisis dasar.');
    } finally {
      setIsLoading(false);
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const renderFormattedText = (text: string) => {
    return text.split('\n').map((line, i) => {
      if (!line.trim()) return null;
      
      // Handle bold text (**)
      const parts = line.split(/(\*\*.*?\*\*)/g);
      
      return (
        <p key={i} className="mb-2.5 text-[#344e41] text-sm md:text-base leading-relaxed">
          {parts.map((part, j) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={j} className="text-[#2b4034] font-bold">{part.slice(2, -2)}</strong>;
            }
            return part;
          })}
        </p>
      );
    });
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={`glass-card bg-gradient-to-br from-white/90 via-[#fdf8f6]/80 to-[#eaddd7]/60 relative overflow-hidden flex flex-col ${isWidget ? 'h-full p-6' : 'p-6 md:p-10'}`}
    >
      <div className="absolute top-[-5%] right-[-5%] w-[30%] h-[30%] bg-[#dda15e]/10 rounded-full blur-[40px] pointer-events-none" />
      <div className="absolute bottom-[-5%] left-[-5%] w-[30%] h-[30%] bg-[#588157]/10 rounded-full blur-[40px] pointer-events-none" />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 relative z-10">
        <div className="flex items-center gap-3">
          <div className="bg-[#588157]/15 p-2.5 rounded-2xl text-[#3a5a40] shadow-sm">
            {aiInsight ? <Sparkles size={24} className="text-[#dda15e]" /> : <BookOpen size={24} />}
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-serif text-[#344e41] font-bold">
              {aiInsight ? 'Insight RuangRasa AI' : 'Catatan Rasa'}
            </h2>
            {!isWidget && <p className="text-[#588157] text-sm mt-0.5">Refleksi perjalanan emosi Anda akhir-akhir ini.</p>}
          </div>
        </div>
        
        <div className="flex flex-wrap items-center gap-2">
          {!isWidget && (
            <button
              onClick={() => setShowReport(true)}
              className="inline-flex items-center justify-center gap-2 px-3 py-2 bg-white/80 text-[#588157] hover:bg-white border border-[#eaddd7] rounded-xl transition-all font-semibold text-sm shadow-sm"
            >
              <Printer size={16} />
              Cetak Laporan
            </button>
          )}
          <button
            onClick={generateAIInsight}
            disabled={isLoading}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#dda15e]/10 text-[#bc6c25] hover:bg-[#dda15e] hover:text-white border border-[#dda15e]/30 rounded-xl transition-all font-semibold text-sm shadow-sm whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            {isLoading ? (
              <Loader2 size={16} className="animate-spin" />
            ) : aiInsight ? (
              <RefreshCw size={16} className="group-hover:rotate-180 transition-transform duration-500" />
            ) : (
              <Sparkles size={16} />
            )}
            {isLoading ? 'Menganalisis...' : aiInsight ? 'Perbarui Wawasan' : 'Generate AI Insight'}
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {error && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-4 p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl relative z-10"
          >
            {error}
          </motion.div>
        )}
      </AnimatePresence>

      <div className={`relative z-10 overflow-y-auto flex-1 pr-2 custom-scrollbar`}>
        {aiInsight ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <div className="bg-white/80 p-5 md:p-6 rounded-2xl border border-white shadow-sm backdrop-blur-md">
              {renderFormattedText(aiInsight)}
            </div>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6 flex flex-col h-full"
          >
            <div className="bg-white/70 p-5 md:p-6 rounded-2xl border border-white shadow-sm backdrop-blur-sm relative">
              <div className="absolute -top-3 -right-3 text-5xl opacity-20 drop-shadow-sm pointer-events-none">
                {primaryMood !== '-' ? MOOD_EMOJIS[primaryMood as keyof typeof MOOD_EMOJIS] : ''}
              </div>
              <p className="text-[#344e41] text-lg font-serif leading-relaxed relative z-10">
                {getReflectionText(primaryMood)}
              </p>
            </div>

            <div className={isWidget ? 'mt-auto' : ''}>
              <h3 className="text-[#3a5a40] font-bold mb-4 flex items-center gap-2 text-sm uppercase tracking-wider">
                <Compass size={18} className="text-[#dda15e]" />
                Saran untuk ke depan
              </h3>
              <ul className="space-y-3">
                {getSuggestions(primaryMood).slice(0, isWidget ? 2 : 3).map((s, i) => (
                  <li key={i} className="flex gap-3 items-start p-3.5 bg-white/50 rounded-xl border border-white/50 shadow-sm hover:shadow-md hover:bg-white/80 transition-all group">
                    <Lightbulb size={18} className="text-[#dda15e] shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                    <span className="text-[#344e41] text-sm md:text-base font-medium">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {showReport && (
          <WeeklyReport 
            entries={entries} 
            aiInsight={aiInsight} 
            onClose={() => setShowReport(false)} 
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};
