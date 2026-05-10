import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import type { JournalEntry } from '../types';
import { MOOD_EMOJIS } from '../types';
import { differenceInDays, format, parseISO } from 'date-fns';
import { Compass, Printer, X, Activity, Target } from 'lucide-react';

interface WeeklyReportProps {
  entries: JournalEntry[];
  aiInsight: string | null;
  onClose: () => void;
}

export const WeeklyReport: React.FC<WeeklyReportProps> = ({ entries, aiInsight, onClose }) => {
  const last7Days = entries.filter(e => differenceInDays(new Date(), parseISO(e.date)) <= 7);

  const moodCounts = last7Days.reduce((acc, entry) => {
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

  const activityCounts = last7Days.reduce((acc, entry) => {
    acc[entry.activity] = (acc[entry.activity] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  let topActivity = '-';
  let maxActCount = 0;
  Object.entries(activityCounts).forEach(([act, count]) => {
    if (count > maxActCount) {
      maxActCount = count;
      topActivity = act;
    }
  });

  const handlePrint = () => {
    window.print();
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
    exit: { opacity: 0, scale: 0.95, transition: { duration: 0.3 } }
  };

  const renderFormattedText = (text: string) => {
    return text.split('\n').map((line, i) => {
      if (!line.trim()) return null;
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <p key={i} className="mb-2 text-[#344e41] text-sm md:text-base leading-relaxed print:text-black">
          {parts.map((part, j) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={j} className="font-bold">{part.slice(2, -2)}</strong>;
            }
            return part;
          })}
        </p>
      );
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#fdfbf7]/90 backdrop-blur-sm print:p-0 print:bg-white print:block">
      {/* Print overlay style overrides */}
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #printable-report, #printable-report * { visibility: visible; }
          #printable-report { position: absolute; left: 0; top: 0; width: 100%; border: none; box-shadow: none; background: white; }
          .no-print { display: none !important; }
        }
      `}</style>

      <motion.div 
        id="printable-report"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-card bg-white/95 p-8 md:p-12 relative shadow-2xl print:shadow-none print:max-h-none print:overflow-visible"
      >
        {/* Background elements */}
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#dda15e]/10 rounded-full blur-[80px] pointer-events-none print:hidden" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#588157]/10 rounded-full blur-[80px] pointer-events-none print:hidden" />

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 mb-6 no-print relative z-20">
          <button onClick={handlePrint} className="p-2.5 bg-white border border-[#eaddd7] text-[#3a5a40] rounded-xl hover:bg-[#eaddd7]/20 transition-colors shadow-sm">
            <Printer size={20} />
          </button>
          <button onClick={onClose} className="p-2.5 bg-white border border-[#eaddd7] text-[#3a5a40] rounded-xl hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition-colors shadow-sm">
            <X size={20} />
          </button>
        </div>

        {/* Header */}
        <div className="text-center mb-10 pb-8 border-b border-[#eaddd7] relative z-10">
          <div className="flex justify-center mb-4 text-[#3a5a40]">
            <Compass size={40} className="print:text-black" />
          </div>
          <h1 className="text-3xl font-serif font-bold text-[#2b4034] tracking-tight print:text-black">Laporan Mingguan</h1>
          <p className="text-[#588157] mt-2 font-medium print:text-gray-600">RuangRasa</p>
          <p className="text-sm text-[#a3b18a] mt-1 font-medium print:text-gray-500">Petakan rasa, pahami dirimu.</p>
          <div className="text-sm text-[#bc6c25] mt-1 print:text-gray-500">{format(new Date(), 'dd MMMM yyyy')}</div>
        </div>

        {/* Core Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 relative z-10">
          <div className="p-4 bg-[#fdfbf7] border border-[#eaddd7] rounded-2xl text-center print:border-gray-200">
            <div className="text-[#588157] text-xs font-bold uppercase tracking-wider mb-2 print:text-gray-500">Total Check-in</div>
            <div className="text-3xl font-serif text-[#344e41] print:text-black">{last7Days.length}</div>
          </div>
          <div className="p-4 bg-[#fdfbf7] border border-[#eaddd7] rounded-2xl text-center print:border-gray-200">
            <div className="text-[#588157] text-xs font-bold uppercase tracking-wider mb-2 print:text-gray-500">Mood Dominan</div>
            <div className="text-2xl font-serif text-[#344e41] flex items-center justify-center gap-2 print:text-black">
              {mostFrequentMood !== '-' ? MOOD_EMOJIS[mostFrequentMood as keyof typeof MOOD_EMOJIS] : ''} {mostFrequentMood}
            </div>
          </div>
          <div className="p-4 bg-[#fdfbf7] border border-[#eaddd7] rounded-2xl text-center print:border-gray-200">
            <div className="text-[#588157] text-xs font-bold uppercase tracking-wider mb-2 flex items-center justify-center gap-1 print:text-gray-500"><Activity size={12}/> Aktivitas Utama</div>
            <div className="text-xl font-serif text-[#344e41] print:text-black mt-2">{topActivity}</div>
          </div>
          <div className="p-4 bg-[#fdfbf7] border border-[#eaddd7] rounded-2xl text-center print:border-gray-200">
            <div className="text-[#588157] text-xs font-bold uppercase tracking-wider mb-2 flex items-center justify-center gap-1 print:text-gray-500"><Target size={12}/> Pencapaian</div>
            <div className="text-sm font-medium text-[#344e41] print:text-black mt-2">
              {last7Days.filter(e => e.goal.trim() !== '').length} Target Diset
            </div>
          </div>
        </div>

        {/* AI Insight or Fallback Content */}
        <div className="mb-10 relative z-10">
          <h2 className="text-xl font-serif font-bold text-[#344e41] mb-6 pb-2 border-b-2 border-[#dda15e]/30 print:text-black print:border-gray-300">
            Refleksi & Wawasan
          </h2>
          <div className="bg-[#fdfbf7]/50 p-6 rounded-2xl border border-[#eaddd7] print:border-gray-200 print:bg-white">
            {aiInsight ? (
              renderFormattedText(aiInsight)
            ) : (
              <p className="text-[#588157] italic print:text-gray-600">
                Wawasan AI belum dibuat. Klik tombol "Generate AI Insight" di menu Insights untuk menyertakan analisis di sini.
              </p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center pt-8 border-t border-[#eaddd7] relative z-10 print:border-gray-200">
          <p className="text-sm text-[#a3b18a] font-serif italic print:text-gray-500">
            "Setiap rasa layak diberi ruang untuk dipahami."
          </p>
        </div>

      </motion.div>
    </div>
  );
};
