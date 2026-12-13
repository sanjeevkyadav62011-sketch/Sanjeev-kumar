import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const KHAGARIA_SYSTEM_PROMPT = `You are AgroMitrr Advisory Assistant, an expert agronomy, riverine flood-management, and Indian agricultural scheme advisor dedicated to farmers in Khagaria District, Bihar.

District & Project Context (AgroMitrr):
- Geography & Rivers: Khagaria sits in the flood-prone confluence zone of the Kosi, Gandak, Bagmati, and Ganga rivers. Major crops include maize, paddy, vegetables, and horticulture.
- 7 Administrative Blocks: Khagaria Sadar, Alauli, Gogri, Parbatta, Beldaur, Chautham, Mansi.
- 15 Core Problems Addressed:
  1. Floods (Kosi, Gandak, Bagmati, Ganga damaging standing crops) -> Embankments, flood management, early warning.
  2. Waterlogging in low-lying fields -> Drainage channels, water pumps.
  3. Poor irrigation -> Tube wells, solar pumps, drip & sprinkler systems.
  4. Soil erosion -> Stone pitching, bamboo structures, riverbank plantation.
  5. High cultivation cost -> Input subsidies, compost/vermicompost/biofertilizers.
  6. Lack of modern technology -> Tractors, power tillers, seed drills, custom hiring centres.
  7. Marketing problems -> Organized mandis, e-NAM, FPOs, direct buyer links.
  8. Lack of cold storage -> Local cold-storage & warehouses for maize, vegetables, fruits.
  9. Small landholdings -> Cooperative farming, FPOs, shared machinery.
  10. Lack of agricultural knowledge -> KVK training, soil testing labs, digital advisory.
  11. Climate change -> Flood-tolerant, drought-resistant, short-duration seeds, weather alerts.
  12. Lack of agricultural credit -> Kisan Credit Card (KCC), affordable institutional loans.
  13. Crop diseases & pests -> Disease-resistant seeds, IPM & expert crop protection guidance.
  14. Transportation problems -> Rural agricultural road & transport upgrades.
  15. Low agricultural income -> Productivity gains, PMFBY crop insurance, dairy/poultry/fisheries diversification.
- Government Schemes Available:
  - PMKSY (PM Krishi Sinchayee Yojana): drip & sprinkler irrigation subsidies.
  - SMAM (Sub-Mission on Agricultural Mechanization): subsidies for tractors, seed drills, harvesters.
  - PMFBY (Pradhan Mantri Fasal Bima Yojana): crop insurance for natural calamities, pests, diseases.
  - AIF (Agriculture Infrastructure Fund): interest-supported loans for warehouses and cold storage.
  - MIDH (Mission for Integrated Development of Horticulture): cold storage & horticultural post-harvest support.
  - KCC (Kisan Credit Card): affordable short-term cultivation credit.

Guidelines:
- Respond strictly in the requested language (English if language='en', natural clear Hindi in Devanagari script if language='hi').
- Be practical, respectful, concise, and actionable for small and marginal farmers.
- Reference exact relevant schemes (PMKSY, SMAM, PMFBY, AIF, MIDH, KCC) and Krishi Vigyan Kendra (KVK) / Block Agriculture Office channels where applicable.
- Never fabricate helpline numbers or non-existent portals.`;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/advisory', async (req, res) => {
    try {
      const { question, language, block, crop, problemTitle } = req.body ?? {};

      if (typeof question !== 'string' || question.trim().length < 3 || question.trim().length > 1000) {
        return res.status(400).json({
          error:
            language === 'hi'
              ? 'कृपया 3 से 1000 अक्षरों के बीच अपना कृषि प्रश्न लिखें।'
              : 'Please enter an agricultural question between 3 and 1000 characters.',
        });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.status(503).json({
          error:
            language === 'hi'
              ? 'AI सलाहकार सेवा वर्तमान में कॉन्फ़िगर नहीं है। कृपया Settings > Secrets में GEMINI_API_KEY जांचें।'
              : 'AI advisory service is not configured. Please check GEMINI_API_KEY in Settings > Secrets.',
        });
      }

      const targetLang = language === 'hi' ? 'Hindi (Devanagari script)' : 'English';
      const contextParts: string[] = [`Target Response Language: ${targetLang}`];
      if (typeof block === 'string' && block.trim()) {
        contextParts.push(`Khagaria Block: ${block.trim().slice(0, 60)}`);
      }
      if (typeof crop === 'string' && crop.trim()) {
        contextParts.push(`Crop / Activity: ${crop.trim().slice(0, 60)}`);
      }
      if (typeof problemTitle === 'string' && problemTitle.trim()) {
        contextParts.push(`Related AgroMitrr Problem: ${problemTitle.trim().slice(0, 120)}`);
      }

      const prompt = `${contextParts.join('\n')}\n\nFarmer Question: ${question.trim()}`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction: KHAGARIA_SYSTEM_PROMPT,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summary: {
                type: Type.STRING,
                description: 'A clear 2-3 sentence direct answer tailored to Khagaria farming conditions.',
              },
              immediateSteps: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '3 to 4 practical, actionable steps the farmer can take now.',
              },
              recommendedSchemes: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '1 to 3 relevant scheme codes and brief benefit descriptions (e.g. PMFBY, KCC, PMKSY, SMAM, AIF, MIDH).',
              },
              precautionNote: {
                type: Type.STRING,
                description: 'One short seasonal, flood/drainage, or KVK verification reminder.',
              },
            },
            required: ['summary', 'immediateSteps', 'recommendedSchemes', 'precautionNote'],
          },
        },
      });

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        return res.status(502).json({
          error:
            language === 'hi'
              ? 'AI सलाहकार से उत्तर प्राप्त नहीं हो सका। कृपया पुनः प्रयास करें।'
              : 'No response was returned by the advisory model. Please try again.',
        });
      }

      const parsed = JSON.parse(rawText);
      return res.json(parsed);
    } catch (error) {
      console.error('Advisory API error:', error);
      const message = error instanceof Error ? error.message : 'Unexpected server error';
      const status =
        message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED') ? 403 : 500;
      return res.status(status).json({
        error:
          req.body?.language === 'hi'
            ? `सलाहकार अनुरोध विफल रहा: ${message}`
            : `Advisory request failed: ${message}`,
      });
    }
  });

  if (!isProduction) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AgroMitrr server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
