import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Map, BrainCircuit, Heart, ArrowRight, SkipForward, Compass } from 'lucide-react';

interface OnboardingProps {
  onComplete: () => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: 'Beri Nama pada Rasa',
      description: 'Luangkan sejenak waktu setiap hari untuk mencatat emosi, aktivitas, dan cerita kecil yang sedang Anda bawa.',
      icon: Heart,
      color: 'text-[#e63946]',
      bg: 'bg-[#e63946]/10'
    },
    {
      title: 'Lihat Pola Kebiasaan',
      description: 'Setiap check-in membentuk peta visual yang membantu Anda membaca ritme diri dengan lebih lembut.',
      icon: Map,
      color: 'text-[#2a9d8f]',
      bg: 'bg-[#2a9d8f]/10'
    },
    {
      title: 'Refleksi & Tumbuh',
      description: 'Dapatkan insight mingguan dan saran praktis untuk merawat perjalanan rasa Anda, satu hari demi satu hari.',
      icon: BrainCircuit,
      color: 'text-[#dda15e]',
      bg: 'bg-[#dda15e]/10'
    }
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  const currentStep = steps[step];
  const Icon = currentStep.icon;

  const containerVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } },
    exit: { opacity: 0, scale: 1.05, transition: { duration: 0.3 } }
  };

  const contentVariants: Variants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
    exit: { opacity: 0, x: -20, transition: { duration: 0.3 } }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#fdfbf7]/80 backdrop-blur-xl">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="w-full max-w-lg glass-card p-8 md:p-12 relative overflow-hidden shadow-2xl border border-white"
      >
        {/* Background elements */}
        <div className="absolute top-[-20%] right-[-20%] w-[60%] h-[60%] bg-[#dda15e]/15 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-[-20%] left-[-20%] w-[60%] h-[60%] bg-[#588157]/15 rounded-full blur-[80px] pointer-events-none" />
        
        {/* Branding header */}
        <div className="flex items-center justify-center gap-2 mb-12 relative z-10">
          <Compass className="text-[#3a5a40] animate-[spin_60s_linear_infinite]" size={24} />
          <h1 className="text-xl font-serif font-bold text-[#2b4034] tracking-tight">
            <span className="text-[#588157]">Ruang</span>Rasa
          </h1>
        </div>

        {/* Carousel Content */}
        <div className="relative z-10 min-h-[220px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="flex flex-col items-center text-center"
            >
              <div className={`p-6 rounded-3xl mb-6 ${currentStep.bg} ${currentStep.color}`}>
                <Icon size={48} strokeWidth={1.5} />
              </div>
              <h2 className="text-2xl font-serif font-bold text-[#344e41] mb-3">{currentStep.title}</h2>
              <p className="text-[#588157] leading-relaxed max-w-sm">{currentStep.description}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center gap-2 my-8 relative z-10">
          {steps.map((_, i) => (
            <div 
              key={i} 
              className={`h-2 rounded-full transition-all duration-500 ${step === i ? 'w-8 bg-[#3a5a40]' : 'w-2 bg-[#3a5a40]/20'}`}
            />
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between mt-8 relative z-10">
          <button 
            onClick={onComplete}
            className="flex items-center gap-2 text-sm font-medium text-[#588157] hover:text-[#3a5a40] transition-colors"
          >
            <SkipForward size={16} /> Lewati
          </button>

          <button 
            onClick={handleNext}
            className="flex items-center gap-2 px-6 py-3 bg-[#3a5a40] text-white rounded-full font-medium shadow-md hover:bg-[#2b4034] hover:shadow-lg transition-all active:scale-95"
          >
            {step === steps.length - 1 ? 'Mulai Perjalanan' : 'Lanjut'}
            <ArrowRight size={18} />
          </button>
        </div>
      </motion.div>
    </div>
  );
};
