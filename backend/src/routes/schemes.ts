import { Router, Request, Response } from 'express';
import Scheme from '../models/Scheme';
import User from '../models/User';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import { getSchemesForEligibility } from '../services/schemeStore';

const router = Router();

// GET /api/schemes - Fetch all schemes or filter by category
router.get('/', async (req: Request, res: Response) => {
  try {
    const { category, search } = req.query;
    let schemes = await getSchemesForEligibility();

    if (category && typeof category === 'string' && category !== 'All') {
      const targetCat = category.toLowerCase().trim();
      schemes = schemes.filter(s => {
        if (!s.category) return false;
        const cat = s.category.toLowerCase().trim();
        return cat === targetCat || cat.includes(targetCat) || targetCat.includes(cat);
      });
    }
    if (search && typeof search === 'string') {
      const q = search.toLowerCase().trim();
      schemes = schemes.filter(s => 
        (s.name && s.name.toLowerCase().includes(q)) || 
        (s.shortDescription && s.shortDescription.toLowerCase().includes(q)) ||
        (s.category && s.category.toLowerCase().includes(q)) ||
        (s.schemeId && s.schemeId.toLowerCase().includes(q))
      );
    }

    res.json({ schemes });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Error fetching schemes.' });
  }
});

// GET /api/schemes/saved - Get bookmarked schemes for logged-in user
router.get('/saved', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findById(req.user?.id).populate('savedSchemes');
    if (!user) return res.status(404).json({ error: 'User not found.' });

    res.json({ savedSchemes: user.savedSchemes });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Error fetching saved schemes.' });
  }
});

// POST /api/schemes/saved - Bookmark or un-bookmark a scheme
router.post('/saved', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { schemeId } = req.body;
    if (!schemeId) return res.status(400).json({ error: 'schemeId is required.' });

    const scheme = await Scheme.findById(schemeId);
    if (!scheme) return res.status(404).json({ error: 'Scheme not found.' });

    const user = await User.findById(req.user?.id);
    if (!user) return res.status(404).json({ error: 'User not found.' });

    const isAlreadySaved = user.savedSchemes.some(id => id.toString() === schemeId);

    if (isAlreadySaved) {
      user.savedSchemes = user.savedSchemes.filter(id => id.toString() !== schemeId);
      await user.save();
      return res.json({ message: 'Scheme removed from saved bookmarks', isSaved: false });
    } else {
      user.savedSchemes.push(scheme._id as any);
      await user.save();
      return res.json({ message: 'Scheme saved successfully', isSaved: true });
    }
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Error bookmarking scheme.' });
  }
});

// GET /api/schemes/:id - Fetch single scheme detail by MongoDB ID or schemeId
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const schemeParam = req.params.id as string;
    const allSchemes = await getSchemesForEligibility();

    let scheme = allSchemes.find(s => 
      (s._id && s._id.toString() === schemeParam) || 
      (s.schemeId && s.schemeId.toUpperCase() === schemeParam.toUpperCase()) ||
      (s.name && s.name.toLowerCase() === schemeParam.toLowerCase())
    );

    if (!scheme) return res.status(404).json({ error: 'Scheme not found.' });

    res.json({ scheme });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Error fetching scheme details.' });
  }
});

export default router;
