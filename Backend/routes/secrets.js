import express from 'express';
import jwt from 'jsonwebtoken';
import Secret from '../models/Secret.js';
import User from '../models/User.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';

function authMiddleware(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ message: 'No token' });
  const token = auth.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
}

// Create a secret
router.post('/', authMiddleware, async (req, res) => {
  const { content } = req.body;
  try {
    const secret = await Secret.create({ user: req.userId, content });
    res.json(secret);
  } catch {
    res.status(500).json({ message: 'Failed to save secret' });
  }
});

// Get all secrets for user
router.get('/', authMiddleware, async (req, res) => {
  try {
    const secrets = await Secret.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json(secrets);
  } catch {
    res.status(500).json({ message: 'Failed to fetch secrets' });
  }
});

export default router;
