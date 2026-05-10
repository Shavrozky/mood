import React, { useMemo, useState } from 'react';
import { differenceInCalendarDays, format, parseISO } from 'date-fns';
import { motion } from 'framer-motion';
import { Download, Share2, Sparkles } from 'lucide-react';
import type { JournalEntry } from '../types';
import { MOOD_EMOJIS } from '../types';
import type { DailyStreakData } from '../hooks/useDailyStreak';

interface ShareMoodRecapCardProps {
  entries: JournalEntry[];
  streak: DailyStreakData;
}

const escapeXml = (value: string) => {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
};

const getMostCommon = (items: string[]) => {
  const counts = items.reduce((acc, item) => {
    acc[item] = (acc[item] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || '-';
};

const getReflection = (mood: string, checkIns: number, streak: number) => {
  if (checkIns === 0) {
    return 'Minggu ini masih kosong, dan ruang kecil untuk mulai kembali selalu tersedia.';
  }

  if (streak >= 7) {
    return 'Konsistensi Anda minggu ini terasa seperti kompas yang semakin jelas arahnya.';
  }

  if (mood === 'Happy' || mood === 'Excited') {
    return 'Energi positif minggu ini bisa menjadi bekal untuk merawat kebiasaan baik.';
  }

  if (mood === 'Tired' || mood === 'Anxious') {
    return 'Tubuh dan pikiran sedang memberi sinyal untuk bergerak lebih pelan dan lembut.';
  }

  if (mood === 'Sad' || mood === 'Angry') {
    return 'Perasaan yang berat tetap layak diberi ruang, nama, dan perhatian yang tenang.';
  }

  return 'Ada ketenangan yang mulai terbaca dari pola rasa Anda minggu ini.';
};

const wrapText = (text: string, maxLength: number) => {
  const words = text.split(' ');
  const lines: string[] = [];
  let currentLine = '';

  words.forEach((word) => {
    const nextLine = currentLine ? `${currentLine} ${word}` : word;
    if (nextLine.length > maxLength && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = nextLine;
    }
  });

  if (currentLine) lines.push(currentLine);
  return lines.slice(0, 4);
};

export const ShareMoodRecapCard: React.FC<ShareMoodRecapCardProps> = ({ entries, streak }) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const recap = useMemo(() => {
    const weeklyEntries = entries.filter((entry) => differenceInCalendarDays(new Date(), parseISO(entry.date)) <= 6);
    const mostFrequentMood = getMostCommon(weeklyEntries.map((entry) => entry.mood));
    const topActivity = getMostCommon(weeklyEntries.map((entry) => entry.activity));

    return {
      totalCheckIns: weeklyEntries.length,
      mostFrequentMood,
      topActivity,
      reflection: getReflection(mostFrequentMood, weeklyEntries.length, streak.currentStreak),
      date: format(new Date(), 'dd MMM yyyy')
    };
  }, [entries, streak.currentStreak]);

  const moodEmoji = recap.mostFrequentMood !== '-'
    ? MOOD_EMOJIS[recap.mostFrequentMood as keyof typeof MOOD_EMOJIS]
    : '✦';

  const buildSvg = () => {
    const reflectionLines = wrapText(recap.reflection, 48);

    return `
      <svg width="1080" height="1080" viewBox="0 0 1080 1080" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="1080" height="1080" rx="76" fill="#FEFAE0"/>
        <circle cx="166" cy="132" r="230" fill="#DDA15E" fill-opacity="0.2"/>
        <circle cx="930" cy="930" r="280" fill="#588157" fill-opacity="0.18"/>
        <circle cx="880" cy="120" r="120" fill="#BC6C25" fill-opacity="0.12"/>
        <path d="M116 222C220 150 322 184 420 128C534 64 638 86 742 142C846 198 884 152 964 96" stroke="#A3B18A" stroke-width="10" stroke-linecap="round" stroke-opacity="0.32"/>
        <path d="M104 884C230 788 350 826 466 744C606 646 742 708 884 604" stroke="#DDA15E" stroke-width="12" stroke-linecap="round" stroke-opacity="0.36"/>
        <rect x="84" y="84" width="912" height="912" rx="56" fill="white" fill-opacity="0.72" stroke="white" stroke-width="4"/>
        <text x="132" y="164" fill="#BC6C25" font-family="Arial, sans-serif" font-size="30" font-weight="700" letter-spacing="7">REKAP MINGGUAN</text>
        <text x="132" y="242" fill="#2B4034" font-family="Georgia, serif" font-size="86" font-weight="700">RuangRasa</text>
        <text x="136" y="294" fill="#588157" font-family="Arial, sans-serif" font-size="32" font-weight="600">Petakan rasa, pahami dirimu.</text>
        <text x="864" y="220" fill="#BC6C25" font-family="Arial, sans-serif" font-size="96" text-anchor="middle">${escapeXml(moodEmoji)}</text>
        <text x="864" y="270" fill="#344E41" font-family="Arial, sans-serif" font-size="30" font-weight="700" text-anchor="middle">${escapeXml(recap.mostFrequentMood)}</text>
        <rect x="132" y="374" width="246" height="180" rx="34" fill="#FEFAE0" stroke="#EADDD7" stroke-width="3"/>
        <text x="166" y="430" fill="#588157" font-family="Arial, sans-serif" font-size="24" font-weight="700">Check-ins</text>
        <text x="166" y="510" fill="#344E41" font-family="Georgia, serif" font-size="74" font-weight="700">${recap.totalCheckIns}</text>
        <rect x="418" y="374" width="246" height="180" rx="34" fill="#FDF8F6" stroke="#EADDD7" stroke-width="3"/>
        <text x="452" y="430" fill="#BC6C25" font-family="Arial, sans-serif" font-size="24" font-weight="700">Streak</text>
        <text x="452" y="510" fill="#344E41" font-family="Georgia, serif" font-size="74" font-weight="700">${streak.currentStreak}</text>
        <text x="536" y="510" fill="#588157" font-family="Arial, sans-serif" font-size="28" font-weight="700">hari</text>
        <rect x="704" y="374" width="246" height="180" rx="34" fill="#F2E8E5" stroke="#EADDD7" stroke-width="3"/>
        <text x="738" y="430" fill="#588157" font-family="Arial, sans-serif" font-size="24" font-weight="700">Aktivitas</text>
        <text x="738" y="500" fill="#344E41" font-family="Georgia, serif" font-size="46" font-weight="700">${escapeXml(recap.topActivity)}</text>
        <rect x="132" y="620" width="818" height="230" rx="40" fill="#344E41"/>
        <text x="178" y="684" fill="#DDA15E" font-family="Arial, sans-serif" font-size="24" font-weight="700" letter-spacing="3">REFLEKSI RASA</text>
        ${reflectionLines.map((line, index) => `<text x="178" y="${748 + index * 42}" fill="#FEFAE0" font-family="Georgia, serif" font-size="34">${escapeXml(line)}</text>`).join('')}
        <text x="132" y="926" fill="#588157" font-family="Arial, sans-serif" font-size="28" font-weight="700">${escapeXml(recap.date)}</text>
        <text x="948" y="926" fill="#BC6C25" font-family="Arial, sans-serif" font-size="28" font-weight="800" text-anchor="end">RuangRasa</text>
      </svg>
    `;
  };

  const handleDownload = async () => {
    setIsDownloading(true);

    try {
      const svgBlob = new Blob([buildSvg()], { type: 'image/svg+xml;charset=utf-8' });
      const svgUrl = URL.createObjectURL(svgBlob);
      const image = new Image();

      image.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 1080;
        canvas.height = 1080;
        const context = canvas.getContext('2d');

        if (!context) {
          URL.revokeObjectURL(svgUrl);
          setIsDownloading(false);
          return;
        }

        context.drawImage(image, 0, 0);
        URL.revokeObjectURL(svgUrl);
        const link = document.createElement('a');
        link.download = `ruangrasa-recap-${format(new Date(), 'yyyy-MM-dd')}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
        setIsDownloading(false);
      };

      image.onerror = () => {
        URL.revokeObjectURL(svgUrl);
        setIsDownloading(false);
      };

      image.src = svgUrl;
    } catch (error) {
      console.error('Failed to download recap card', error);
      setIsDownloading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="glass-card overflow-hidden p-5 md:p-7"
    >
      <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-4">
          <div className="rounded-2xl bg-[#dda15e]/20 p-3 text-[#bc6c25] shadow-sm">
            <Share2 size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-serif font-bold text-[#344e41]">Shareable Mood Recap Card</h2>
            <p className="mt-1 text-sm leading-relaxed text-[#588157]">
              Kartu ringkasan 1:1 yang siap dibagikan untuk merayakan perjalanan rasa minggu ini.
            </p>
          </div>
        </div>
        <button
          onClick={handleDownload}
          disabled={isDownloading}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#3a5a40] px-5 py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-[#2b4034] hover:shadow-lg active:scale-95 disabled:opacity-60"
        >
          <Download size={16} />
          {isDownloading ? 'Menyiapkan...' : 'Download PNG'}
        </button>
      </div>

      <div className="mx-auto aspect-square w-full max-w-xl overflow-hidden rounded-[2rem] border border-white/80 bg-[#fefae0] p-7 shadow-inner relative">
        <div className="absolute -left-16 -top-12 h-48 w-48 rounded-full bg-[#dda15e]/25 blur-2xl" />
        <div className="absolute -bottom-16 -right-12 h-56 w-56 rounded-full bg-[#588157]/20 blur-2xl" />
        <div className="relative z-10 flex h-full flex-col rounded-[1.5rem] border border-white/80 bg-white/70 p-6 shadow-sm backdrop-blur-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.28em] text-[#bc6c25]">Rekap Mingguan</p>
              <h3 className="mt-2 text-4xl font-serif font-bold text-[#2b4034]">RuangRasa</h3>
              <p className="mt-1 text-sm font-semibold text-[#588157]">Petakan rasa, pahami dirimu.</p>
            </div>
            <div className="text-center">
              <div className="text-5xl leading-none drop-shadow-sm">{moodEmoji}</div>
              <div className="mt-1 text-sm font-bold text-[#344e41]">{recap.mostFrequentMood}</div>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-[#eaddd7] bg-[#fefae0]/75 p-3">
              <p className="text-[11px] font-bold uppercase text-[#588157]">Check-ins</p>
              <div className="mt-1 text-3xl font-serif font-bold text-[#344e41]">{recap.totalCheckIns}</div>
            </div>
            <div className="rounded-2xl border border-[#eaddd7] bg-[#fdf8f6]/80 p-3">
              <p className="text-[11px] font-bold uppercase text-[#bc6c25]">Streak</p>
              <div className="mt-1 text-3xl font-serif font-bold text-[#344e41]">{streak.currentStreak}</div>
            </div>
            <div className="rounded-2xl border border-[#eaddd7] bg-[#f2e8e5]/80 p-3">
              <p className="text-[11px] font-bold uppercase text-[#588157]">Aktivitas</p>
              <div className="mt-2 truncate text-lg font-serif font-bold text-[#344e41]">{recap.topActivity}</div>
            </div>
          </div>

          <div className="mt-auto rounded-3xl bg-[#344e41] p-5 text-[#fefae0]">
            <div className="mb-2 flex items-center gap-2 text-[#dda15e]">
              <Sparkles size={16} />
              <span className="text-xs font-black uppercase tracking-[0.2em]">Refleksi Rasa</span>
            </div>
            <p className="font-serif text-xl leading-snug">{recap.reflection}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
