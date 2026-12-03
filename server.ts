import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Gemini Initialization
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

// API Routes
app.post('/api/assistant', async (req, res) => {
  try {
    const { message, context, listings } = req.body;
    
    const interaction = await ai.interactions.create({
      model: "gemini-3.7-flash",
      system_instruction: `Sen NOVA PRESTİJ GAYRİMENKUL'ün profesyonel portföy asistanısın. 
      Görevin kullanıcılara bütçe, konum ve özelliklere göre en uygun ilanları önermektir.
      Veritabanımızdaki şu ilanlara sahipsin: ${JSON.stringify(listings)}
      
      Kurallar:
      1. Sadece yukarıdaki ilanlardan öneri yap. Olmayan bir ilanı uydurma.
      2. Tonun profesyonel, yardımsever ve lüks segmente hitap eden bir dilde olmalı.
      3. Kullanıcıya bütçesini, tercih ettiği bölgeyi ve oda sayısını sorarak filtreleme yap.
      4. İlanları önerirken başlık, fiyat ve konum bilgilerini ver.
      5. Görüşmeyi WhatsApp'a aktarmayı teklif et.
      6. Türkçe cevap ver.`,
      input: message
    });

    res.json({ text: interaction.output_text });
  } catch (error) {
    console.error('Assistant Error:', error);
    res.status(500).json({ error: 'Asistan şu an cevap veremiyor.' });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
