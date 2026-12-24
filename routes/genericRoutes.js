import express from 'express';
import { getAllData , getCallData} from '../controllers/genericController.js';
import { getUserSettings, setConfigurations } from '../controllers/userSettingsController.js';
import { setVoice } from '../controllers/userSettingsController.js';
import { setLanguage } from '../controllers/userSettingsController.js';
import { getGeminiSummary } from '../controllers/geminiController.js';

const router = express.Router();

/**
 * @openapi
 * /api/data:
 *   get:
 *     summary: Get all data
 *     tags:
 *       - Generic
 *     responses:
 *       200:
 *         description: Data list
 */
router.get('/data', getAllData);

/**
 * @openapi
 * /api/callData:
 *   get:
 *     summary: Get call data
 *     tags:
 *       - Generic
 *     responses:
 *       200:
 *         description: Call data
 */
router.get('/callData', getCallData);
// Route to set language for a user
/**
 * @openapi
 * /api/language-set:
 *   post:
 *     summary: Set language for a user
 *     tags:
 *       - Generic
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Updated
 */
router.post('/language-set', setLanguage);

// Route to set voice for a user
/**
 * @openapi
 * /api/voice-set:
 *   post:
 *     summary: Set voice for a user
 *     tags:
 *       - Generic
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Updated
 */
router.post('/voice-set', setVoice);

/**
 * @openapi
 * /api/configurations-set:
 *   post:
 *     summary: Set configurations
 *     tags:
 *       - Generic
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Updated
 */
router.post('/configurations-set', setConfigurations);

/**
 * @openapi
 * /api/user-settings/{userId}:
 *   get:
 *     summary: Get user settings
 *     tags:
 *       - Generic
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User settings
 */
router.get('/user-settings/:userId', getUserSettings);

/**
 * @openapi
 * /api/gemini-summary:
 *   post:
 *     summary: Get Gemini summary
 *     tags:
 *       - Generic
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Summary
 */
router.post('/gemini-summary', getGeminiSummary);

export default router;