import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { useJournal } from './hooks/useJournal';
import { useDailyStreak } from './hooks/useDailyStreak';
import { CheckInForm } from './components/CheckInForm';
import { Dashboard } from './components/Dashboard';
import { DailyReminder } from './components/DailyReminder';
import { ShareMoodRecapCard } from './components/ShareMoodRecapCard';
import { MoodMap } from './components/MoodMap';
import { History } from './components/History';
import { Reflection } from './components/Reflection';
import { MoodPassport } from './components/MoodPassport';
import { Onboarding } from './components/Onboarding';
import { Map, PlusCircle, History as HistoryIcon, LayoutDashboard, BrainCircuit, Compass, Stamp as StampIcon, AlertTriangle, RotateCcw } from 'lucide-react';

type Tab = 'dashboard' | 'check-in' | 'map' | 'history' | 'reflection' | 'passport';

function App() {
  const { entries, addEntry, deleteEntry, clearAll, addDemoData } = useJournal();
  const streak = useDailyStreak(entries);
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [showOnboarding, setShowOnboarding] = useState(() => {
    return localStorage.getItem('moodmap_onboarded') !== 'true';
  });
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showResetSuccess, setShowResetSuccess] = useState(false);

  const handleCompleteOnboarding = () => {
    localStorage.setItem('moodmap_onboarded', 'true');
    setShowOnboarding(false);
    setShowResetSuccess(false);
  };

  const handleResetData = () => {
    const knownAppKeys = [
      'moodmap_entries',
      'moodmap_onboarded',
      'moodmap_demo_entries',
      'moodmap_passport_stamps',
      'moodmap_achievement_progress',
      'moodmap_weekly_report',
      'moodmap_ai_insight_cache',
      'moodmap_daily_streak',
      'moodmap_daily_reminder_time'
    ];

    Object.keys(localStorage).forEach((key) => {
      if (key.startsWith('moodmap_')) {
        localStorage.removeItem(key);
      }
    });
    knownAppKeys.forEach((key) => localStorage.removeItem(key));

    clearAll();
    setActiveTab('dashboard');
    setShowResetConfirm(false);
    setShowOnboarding(true);
    setShowResetSuccess(true);
  };

  const tabVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.3 } }
  };

  return (
    <>
      <AnimatePresence>
        {showOnboarding && <Onboarding onComplete={handleCompleteOnboarding} />}
      </AnimatePresence>
      <AnimatePresence>
        {showResetSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed top-4 left-1/2 z-[60] -translate-x-1/2 rounded-full border border-[#a3b18a]/50 bg-white/95 px-5 py-3 text-sm font-semibold text-[#3a5a40] shadow-xl backdrop-blur-md"
          >
            Data berhasil direset. RuangRasa kembali ke awal.
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showResetConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2b4034]/40 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="reset-data-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              className="w-full max-w-md overflow-hidden rounded-3xl border border-red-100 bg-white p-6 shadow-2xl md:p-8"
            >
              <div className="mb-5 flex items-start gap-4">
                <div className="rounded-2xl bg-red-50 p-3 text-red-500">
                  <AlertTriangle size={28} />
                </div>
                <div>
                  <h2 id="reset-data-title" className="text-2xl font-serif font-bold text-[#344e41]">
                    Reset semua data?
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#588157]">
                    Tindakan ini akan menghapus catatan mood, data demo, stempel paspor, progres pencapaian, laporan mingguan, cache insight AI, dan status onboarding.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-red-100 bg-red-50/70 p-4 text-sm font-semibold leading-relaxed text-red-700">
                Reset tidak dapat dibatalkan. Setelah dilanjutkan, RuangRasa akan kembali seperti pengguna pertama kali.
              </div>
              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="rounded-full border border-[#eaddd7] bg-white px-5 py-3 text-sm font-bold text-[#588157] transition-colors hover:bg-[#fdf8f6] hover:text-[#344e41]"
                >
                  Cancel
                </button>
                <button
                  onClick={handleResetData}
                  className="rounded-full bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-red-700 hover:shadow-lg active:scale-95"
                >
                  Yes, Reset My Data
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="min-h-screen pb-24 md:pb-12 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#dda15e]/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#a3b18a]/20 rounded-full blur-[100px] pointer-events-none" />

      {/* Hero Section */}
      <header className="pt-12 pb-8 px-6 md:px-12 max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/60 border border-white/80 text-[#bc6c25] text-sm font-medium mb-4 shadow-sm">
            <Compass size={14} />
            <span>Ruang Refleksi Harian</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-[#2b4034] tracking-tight flex items-center gap-3">
            <span className="text-[#588157]">Ruang</span>Rasa
          </h1>
          <p className="text-[#588157] mt-3 font-medium text-lg max-w-lg leading-relaxed">
            Petakan rasa, pahami dirimu. Catat emosi harian, lihat pola kebiasaan, dan temukan insight personal lewat perjalanan rasa yang visual.
          </p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden md:flex relative"
        >
          {/* Subtle decorative compass/sun element */}
          <div className="w-32 h-32 rounded-full border-[1px] border-[#dda15e]/30 flex items-center justify-center animate-[spin_60s_linear_infinite] mb-4">
            <div className="w-24 h-24 rounded-full border-[1px] border-[#dda15e]/40 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#dda15e]/20 to-[#bc6c25]/10 flex items-center justify-center backdrop-blur-sm">
                <Compass className="text-[#bc6c25] opacity-70" size={32} />
              </div>
            </div>
          </div>
          
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2">
            <button 
              onClick={addDemoData}
              className="text-xs font-bold uppercase tracking-wider text-[#dda15e] bg-white/80 border border-[#dda15e]/30 px-4 py-1.5 rounded-full shadow-sm hover:bg-[#dda15e] hover:text-white transition-all whitespace-nowrap"
            >
              🚀 Demo Mode
            </button>
          </div>
        </motion.div>
      </header>

      {/* Main Navigation */}
      <div className="max-w-6xl mx-auto px-4 md:px-12 mb-8 relative z-20">
        <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 md:static md:translate-x-0 glass-card p-2 md:p-2.5 flex items-center gap-1 md:gap-3 w-[95%] md:w-fit overflow-x-auto shadow-2xl md:shadow-sm">
          {[
            { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
            { id: 'check-in', icon: PlusCircle, label: 'Check In' },
            { id: 'map', icon: Map, label: 'Peta Rasa' },
            { id: 'passport', icon: StampIcon, label: 'Paspor' },
            { id: 'history', icon: HistoryIcon, label: 'Logs' },
            { id: 'reflection', icon: BrainCircuit, label: 'Insights' }
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id as Tab)}
                className={`relative flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-3 md:py-2.5 rounded-2xl transition-all font-medium text-sm md:text-base group overflow-hidden ${
                  isActive ? 'text-white shadow-md' : 'text-[#588157] hover:text-[#3a5a40]'
                }`}
              >
                {isActive && (
                  <motion.div 
                    layoutId="activeTab"
                    className={`absolute inset-0 z-0 ${tab.id === 'check-in' ? 'bg-[#bc6c25]' : 'bg-[#3a5a40]'}`}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                {!isActive && (
                  <div className="absolute inset-0 bg-[#eaddd7]/0 group-hover:bg-[#eaddd7]/40 transition-colors z-0" />
                )}
                <Icon size={18} className="relative z-10" />
                <span className="hidden md:inline relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Content Area */}
      <main className="max-w-6xl mx-auto px-4 md:px-12 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={tabVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {activeTab === 'dashboard' && (
              <div className="space-y-8">
                <Dashboard entries={entries} streak={streak} />
                <DailyReminder entries={entries} onStartCheckIn={() => setActiveTab('check-in')} />
                <ShareMoodRecapCard entries={entries} streak={streak} />
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-7">
                    <CheckInForm onAddEntry={(e) => {
                      addEntry(e);
                      setActiveTab('dashboard');
                    }} />
                  </div>
                  <div className="lg:col-span-5 h-full">
                    <Reflection entries={entries} isWidget />
                  </div>
                </div>
                <div className="glass-card p-5 md:p-6 flex flex-col gap-4 border-red-100/80 bg-white/60 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h2 className="text-lg font-serif font-bold text-[#344e41]">Reset Data</h2>
                    <p className="mt-1 text-sm text-[#588157]">
                      Hapus semua data RuangRasa di perangkat ini dan mulai ulang dari awal.
                    </p>
                  </div>
                  <button
                    onClick={() => setShowResetConfirm(true)}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-red-200 bg-red-50 px-5 py-3 text-sm font-bold text-red-600 transition-all hover:bg-red-600 hover:text-white hover:shadow-md active:scale-95"
                  >
                    <RotateCcw size={16} />
                    Reset Data
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'check-in' && (
              <div className="max-w-2xl mx-auto">
                <CheckInForm onAddEntry={(e) => {
                  addEntry(e);
                  setActiveTab('map');
                }} />
              </div>
            )}

            {activeTab === 'map' && (
              <div className="space-y-6">
                <div className="glass-card p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl md:text-3xl font-serif text-[#344e41] font-bold">Peta Rasa Anda</h2>
                    <p className="text-[#588157] mt-1">Setiap check-in menambahkan jejak visual baru, membantu Anda membaca pola rasa dari hari ke hari.</p>
                  </div>
                  <div className="bg-[#fefae0] border border-[#eaddd7] px-4 py-2 rounded-xl inline-flex items-center gap-2 shadow-sm">
                    <span className="w-3 h-3 rounded-full bg-[#dda15e] animate-pulse"></span>
                    <span className="text-sm font-medium text-[#588157]">Peta Langsung</span>
                  </div>
                </div>
                <MoodMap entries={entries} />
              </div>
            )}

            {activeTab === 'history' && (
              <History entries={entries} onDelete={deleteEntry} />
            )}

            {activeTab === 'passport' && (
              <MoodPassport entries={entries} />
            )}

            {activeTab === 'reflection' && (
              <div className="max-w-3xl mx-auto">
                <Reflection entries={entries} />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
    </>
  );
}

export default App;
