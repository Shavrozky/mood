# RuangRasa

**RuangRasa** adalah aplikasi refleksi mood harian yang membantu pengguna mencatat emosi, melihat pola kebiasaan, dan mendapatkan insight personal melalui perjalanan rasa yang visual dan interaktif.

Tagline: **Petakan rasa, pahami dirimu.**

This project was built for **#JuaraVibeCoding**.

---

## ✨ Key Features
- **Peta Rasa Interaktif**: Lihat pola emosi Anda bertumbuh secara visual dari setiap check-in harian.
- **AI Mood Insight**: Dapatkan insight personal, analisis pemicu, dan saran praktis menggunakan Hugging Face Inference API (`Qwen/Qwen2.5-72B-Instruct`).
- **Journey Badges**: Buka lencana berdasarkan konsistensi jurnal, keberanian berefleksi, dan daily streak.
- **Mood Passport**: Paspor visual yang mengumpulkan stempel dari setiap check-in.
- **Export Weekly Report**: Buat laporan mingguan yang rapi dan siap dicetak.
- **Shareable Mood Recap Card**: Unduh kartu rekap mingguan 1:1 untuk dibagikan ke media sosial.
- **Daily Streak & Reminder**: Pantau konsistensi check-in dan atur pengingat lokal yang privacy-friendly.
- **Fully Responsive**: UI glassmorphism bernuansa wellness Indonesia yang nyaman di mobile maupun desktop.

---

## 🛠️ Tech Stack
- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion (for fluid micro-animations), Lucide React.
- **Backend**: Express.js, Node.js.
- **AI Integration**: `@huggingface/inference` SDK.
- **Data Persistence**: LocalStorage (Privacy-first design).

---

## 🚀 Getting Started Locally

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd mood
```

### 2. Install dependencies
```bash
npm install
```

### 3. Setup Environment Variables
To use the AI Insight feature, you need a Hugging Face API token.
1. Create an account at [Hugging Face](https://huggingface.co/)
2. Go to [Settings > Access Tokens](https://huggingface.co/settings/tokens) and create a new **read** token.
3. Rename the `.env.example` file to `.env` in the root of the project.
4. Add your token to the `.env` file:
   ```env
   HF_TOKEN=your_huggingface_token_here
   ```
   *(Note: The `.env` file is safely ignored by Git. Never share your actual token publicly).*

### 4. Run the Fullstack Application
Start both the Express backend and the Vite frontend simultaneously:
```bash
npm run dev:all
```
- The frontend will be running at `http://localhost:5173`
- The backend will be running at `http://localhost:3001`
- Vite proxies `/api/*` requests to the local Express backend.

### 5. Using "Demo Mode"
If you want to quickly see the app in action without manually entering days of data, use the **Demo Mode** button located on the top right of the Hero section (Desktop view). This will instantly generate 7 days of realistic mood data, populating your Peta Rasa, Passport, Badges, streak, and recap card.

---

## Cloud Run Deployment

RuangRasa runs as a single Cloud Run service. The Express backend serves the built React frontend from `dist`, and `/api/insight` stays available from the same origin.

### Production commands

```bash
npm run build
npm start
```

- `npm run build` compiles the React frontend and Express backend.
- `npm start` runs `node dist-server/server.js`.
- The server listens on `process.env.PORT || 3001`.
- Cloud Run injects `PORT` automatically.

### Deploy from source

Use Jakarta region `asia-southeast2` for users in Indonesia:

```bash
gcloud auth login
gcloud config set project PROJECT_ID_KAMU
gcloud run deploy ruangrasa \
  --source . \
  --region asia-southeast2 \
  --allow-unauthenticated
```

The included `Dockerfile` makes the Cloud Run source build deterministic. It installs dependencies, runs `npm run build`, prunes dev dependencies, and starts the compiled Express server.

### Configure HF_TOKEN securely

Recommended: Secret Manager.

```bash
printf "HF_TOKEN_VALUE_KAMU" | gcloud secrets create ruangrasa-hf-token --data-file=-
gcloud run services update ruangrasa \
  --region asia-southeast2 \
  --set-secrets HF_TOKEN=ruangrasa-hf-token:latest
```

Alternative through Google Cloud Console:

1. Open Cloud Run.
2. Select the `ruangrasa` service.
3. Choose **Edit and deploy new revision**.
4. Open **Containers > Variables & Secrets**.
5. Reference a Secret Manager secret as environment variable `HF_TOKEN`.

Do not expose `HF_TOKEN` to the frontend. The frontend only calls `/api/insight`; the token is read by `server.ts` on the backend.

### Production smoke test checklist

After deployment, open the public Cloud Run URL and verify:

- Home page loads correctly.
- Onboarding works.
- Demo Mode works.
- Mood check-in works.
- AI insight endpoint works in production.
- Rule-based fallback appears if AI fails or `HF_TOKEN` is missing.
- Mood Passport works.
- Journey Badges and Daily Streak work.
- Weekly report export works.
- Shareable recap card downloads as PNG.
- Reset Data works.
- Mobile responsive layout is usable.
- Browser console has no unexpected errors.
- No secrets are exposed in frontend code or browser network responses.

---

## 🛡️ Security Notes
- The Hugging Face token is **only** ever accessed via the backend Node.js proxy (`server.ts`).
- The frontend never exposes your API keys to the browser network tab.
- If the AI fails or the token is missing, the app gracefully falls back to a rule-based reflection system, ensuring zero downtime.

---

*Crafted for #JuaraVibeCoding*
