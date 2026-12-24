import express from 'express';
import { upsertDocument, listDocuments, getDocumentById, searchDocuments , fetchAllDocuments, editDocument, deleteDocument } from '../controllers/qdrantController.js';

const router = express.Router();

/**
 * @openapi
 * /api/qdrant/documents:
 *   post:
 *     summary: Add a document to Qdrant
 *     tags:
 *       - Qdrant
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title, description]
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Saved
 *       400:
 *         description: Bad request
 *       500:
 *         description: Server error
 */
router.post('/documents', upsertDocument);
/**
 * @openapi
 * /api/qdrant/documents:
 *   get:
 *     summary: List documents
 *     tags:
 *       - Qdrant
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *       - in: query
 *         name: offset
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of points
 *       500:
 *         description: Server error
 */
router.get('/documents', listDocuments);

/**
 * @openapi
 * /api/qdrant/documents/all:
 *   get:
 *     summary: Fetch all documents from Qdrant collection
 *     tags:
 *       - Qdrant
 *     responses:
 *       200:
 *         description: All documents
 *       500:
 *         description: Server error
 */
router.get('/documents/all', fetchAllDocuments);

/**
 * @openapi
 * /api/qdrant/documents/{id}:
 *   get:
 *     summary: Get a document by id
 *     tags:
 *       - Qdrant
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           oneOf:
 *             - type: integer
 *             - type: string
 *     responses:
 *       200:
 *         description: Point data
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 */
router.get('/documents/:id', getDocumentById);
/**
 * @openapi
 * /api/qdrant/search:
 *   post:
 *     summary: Search documents by text
 *     tags:
 *       - Qdrant
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [query]
 *             properties:
 *               query:
 *                 type: string
 *               limit:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Search results
 *       400:
 *         description: Bad request
 *       500:
 *         description: Server error
 */
router.post('/search', searchDocuments);

/**
 * @openapi
 * /api/qdrant/documents/{id}:
 *   put:
 *     summary: Edit a document in Qdrant
 *     tags:
 *       - Qdrant
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Updated
 *       400:
 *         description: Bad request
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 */
router.put('/documents/:id', editDocument);

/**
 * @openapi
 * /api/qdrant/documents/{id}:
 *   delete:
 *     summary: Delete a document from Qdrant
 *     tags:
 *       - Qdrant
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Deleted
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 */
router.delete('/documents/:id', deleteDocument);

export default router;


