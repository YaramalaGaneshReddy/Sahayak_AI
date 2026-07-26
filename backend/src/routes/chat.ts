import { Router, Request, Response } from 'express';
import { generateRAGAnswer } from '../services/ragService';

const router = Router();

// POST /api/chat
router.post('/', async (req: Request, res: Response) => {
  try {
    const { question, language } = req.body;
    if (!question || typeof question !== 'string' || question.trim() === '') {
      return res.status(400).json({ error: 'A valid question string is required.' });
    }

    const lang: 'en' | 'hi' = language === 'hi' ? 'hi' : 'en';

    const { answer, citedSchemes } = await generateRAGAnswer(question, lang);

    res.json({
      question,
      language: lang,
      answer,
      citedSchemes
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Error processing chat query.' });
  }
});

export default router;
