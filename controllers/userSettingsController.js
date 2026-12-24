import redis from 'redis';
import { Router } from 'express';

const redisClient = redis.createClient({
  url: process.env.REDIS_URL || 'redis://localhost:6379'
});
redisClient.connect();

const router = Router();

// Set language for a user
export const setLanguage = async (req, res) => {
  const { userId, language } = req.body;
  if (!userId || !language) {
    return res.status(400).json({ error: 'userId and language are required' });
  }
  try {
    await redisClient.hSet(`user:${userId}:settings`, 'language', language);
    res.json({ message: 'Language set successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Set voice for a user
export const setVoice = async (req, res) => {
  const { userId, voice } = req.body;
  if (!userId || !voice) {
    return res.status(400).json({ error: 'userId and voice are required' });
  }
  try {
    await redisClient.hSet(`user:${userId}:settings`, 'voice', voice);
    res.json({ message: 'Voice set successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Set multiple configurations for a user
export const setConfigurations = async (req, res) => {
  const { userId, language, voice, basePrompt, greetingMessage, guardrails } = req.body;
  if (!userId) {
    return res.status(400).json({ error: 'userId is required' });
  }
  try {
    const config = {};
    if (language) config.language = language;
    if (voice) config.voice = voice;
    if (basePrompt) config.basePrompt = basePrompt;
    if (greetingMessage) config.greetingMessage = greetingMessage;
    if (guardrails) config.guardrails = guardrails;

    await redisClient.hSet(`user:${userId}:settings`, config);
    res.json({ message: 'Configurations set successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// Get language and voice for a user
export const getUserSettings = async (req, res) => {
  const { userId } = req.params;
  if (!userId) {
    return res.status(400).json({ error: 'userId is required' });
  }
  try {
    const settings = await redisClient.hGetAll(`user:${userId}:settings`);
    res.json(settings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export default router;