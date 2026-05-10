import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { HfInference } from '@huggingface/inference';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const clientDistPath = path.join(process.cwd(), 'dist');

interface InsightEntry {
  date: string;
  mood: string;
  activity: string;
  note?: string;
  goal?: string;
}

app.use(cors());
app.use(express.json());

// Hugging Face API Endpoint
app.post('/api/insight', async (req, res) => {
  try {
    const { entries } = req.body;
    
    if (!entries || !Array.isArray(entries) || entries.length === 0) {
      return res.status(400).json({ error: 'Entries are required' });
    }

    const token = process.env.HF_TOKEN;
    if (!token) {
      return res.status(503).json({ error: 'HF_TOKEN is missing. Fallback to rule-based.' });
    }

    // Format entries for the prompt
    const entriesText = (entries as InsightEntry[]).map((e) => 
      `- Tanggal: ${new Date(e.date).toLocaleDateString('id-ID')}\n  Mood: ${e.mood}\n  Aktivitas: ${e.activity}\n  Catatan: ${e.note || 'Tidak ada'}\n  Target: ${e.goal || 'Tidak ada'}`
    ).join('\n\n');

    const prompt = `Anda adalah asisten empatik, hangat, dan suportif. Analisis jurnal mood berikut dari seorang pengguna dan berikan "Insight" (Wawasan) menggunakan format terstruktur.
Gunakan Bahasa Indonesia yang hangat, bersahabat, dan tidak klinis. Hindari istilah medis seperti depresi, gangguan kecemasan, atau diagnosa klinis lainnya.

Jurnal Pengguna:
${entriesText}

Tolong berikan balasan dengan format persis seperti di bawah ini, tanpa teks pengantar atau penutup tambahan, hanya isi bagian:

1. **Ringkasan Pola Emosi:** (1-2 kalimat)
2. **Pemicu Utama yang Mungkin:** (1 kalimat)
3. **Sorotan Positif:** (1 kalimat hal positif yang ditemukan)
4. **Peringatan Halus:** (Opsional, 1 kalimat jika ada pola kelelahan/stres, jika tidak ada, tulis "Semua terlihat seimbang dan baik.")
5. **Rekomendasi Praktis:** (Berikan tepat 3 poin singkat)
   - Poin 1
   - Poin 2
   - Poin 3
6. **Penutup:** (1 kalimat motivasi singkat yang hangat)`;

    // Call Hugging Face API using the SDK
    const client = new HfInference(token);
    
    const response = await client.chatCompletion({
      model: "Qwen/Qwen2.5-72B-Instruct",
      messages: [
        { role: "system", content: "Anda adalah asisten analisis mood yang empatik." },
        { role: "user", content: prompt }
      ],
      max_tokens: 500,
      temperature: 0.5,
    });

    if (!response.choices || response.choices.length === 0) {
      console.error('HF API Error: No choices returned');
      return res.status(503).json({ error: 'Failed to generate AI insight. Fallback to rule-based.' });
    }

    const result = response.choices[0].message.content;

    res.json({ insight: result });
  } catch (error) {
    console.error('Error generating insight:', error);
    res.status(500).json({ error: 'Internal server error. Fallback to rule-based.' });
  }
});

// Serve the built React app when dist exists. API routes above remain available.
if (fs.existsSync(path.join(clientDistPath, 'index.html'))) {
  app.use(express.static(clientDistPath));
  app.get(/.*/, (req, res) => {
    res.sendFile(path.join(clientDistPath, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
