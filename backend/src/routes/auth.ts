import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'schemesaathi_super_secret_jwt_key_2026';

// POST /api/auth/register
router.post('/register', async (req: Request, res: Response) => {
  try {
    const { name, email, password, profile } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required.' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'An account with this email already exists.' });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const newUser = new User({
      name,
      email,
      passwordHash,
      profile,
      savedSchemes: []
    });

    await newUser.save();

    const token = jwt.sign({ id: newUser._id, email: newUser.email }, JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        profile: newUser.profile
      }
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Server error registering user.' });
  }
});

// POST /api/auth/login
router.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(400).json({ error: 'Invalid email or password.' });
    }

    const token = jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });

    res.json({
      message: 'Logged in successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        profile: user.profile
      }
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Server error logging in.' });
  }
});

// POST /api/auth/google - Authenticate with Google
router.post('/google', async (req: Request, res: Response) => {
  try {
    const { name, email, googleId } = req.body;
    const userEmail = email || 'user.sahayakai@gmail.com';
    const userName = name || 'SahayakAI User';

    let user = null;
    try {
      user = await User.findOne({ email: userEmail });
      if (!user) {
        const dummyHash = await bcrypt.hash(googleId || 'google_oauth_secret_pass', 10);
        user = new User({
          name: userName,
          email: userEmail,
          passwordHash: dummyHash,
          profile: { age: 30, annualIncome: 200000, state: 'All', category: 'General', occupation: 'Worker' },
          savedSchemes: []
        });
        await user.save();
      }
    } catch (dbErr) {
      // Memory fallback if DB offline
    }

    const userId = user ? user._id : 'google_guest_user_123';
    const token = jwt.sign({ id: userId, email: userEmail }, JWT_SECRET, { expiresIn: '7d' });

    res.json({
      message: 'Logged in with Google successfully',
      token,
      user: {
        id: userId,
        name: userName,
        email: userEmail,
        profile: user ? user.profile : { age: 30, annualIncome: 200000 }
      }
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Server error logging in with Google.' });
  }
});

// GET /api/auth/me
router.get('/me', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findById(req.user?.id).populate('savedSchemes');
    if (!user) return res.status(404).json({ error: 'User not found.' });

    res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        profile: user.profile,
        savedSchemes: user.savedSchemes
      }
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Error fetching user profile.' });
  }
});

export default router;
