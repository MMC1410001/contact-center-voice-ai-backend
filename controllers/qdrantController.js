import { QdrantClient } from '@qdrant/js-client-rest';
import dotenv from 'dotenv';
dotenv.config();


// Configure Qdrant client
const qdrantClient = new QdrantClient({
  url: process.env.QDRANT_URL || 'http://localhost:6333',
});

const COLLECTION_NAME = 'documents';
const VECTOR_SIZE = 1536; // Adjust to your embedding size

async function ensureCollectionExists() {
  try {
    const collections = await qdrantClient.getCollections();
    const exists = collections.collections?.some(c => c.name === COLLECTION_NAME);
    if (!exists) {
      await qdrantClient.createCollection(COLLECTION_NAME, {
        vectors: {
          size: VECTOR_SIZE,
          distance: 'Cosine',
        },
      });
    }
  } catch (error) {
    // If server doesn't support listing, try idempotent create
    try {
      await qdrantClient.createCollection(COLLECTION_NAME, {
        vectors: {
          size: VECTOR_SIZE,
          distance: 'Cosine',
        },
      });
    } catch (_) {
      // ignore if already exists
    }
  }
}

function fakeEmbed(text) {
  // Placeholder embedding: deterministic fill to VECTOR_SIZE
  const arr = new Array(VECTOR_SIZE).fill(0);
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
  }
  for (let i = 0; i < VECTOR_SIZE; i++) {
    arr[i] = ((hash ^ (i * 2654435761)) % 1000) / 1000;
  }
  return arr;
}

export const upsertDocument = async (req, res) => {
  try {
    const { title, description } = req.body || {};
    if (!title || !description) {
      return res.status(400).json({ message: 'title and description are required' });
    }

    await ensureCollectionExists();

    // Simple embedding from concatenated text
    const text = `${title}\n\n${description}`;
    const vector = fakeEmbed(text);

    const point = {
      id: Date.now(),
      vector,
      payload: { title, description },
    };

    await qdrantClient.upsert(COLLECTION_NAME, { points: [point] });

    return res.status(200).json({ message: 'Saved to Qdrant', id: point.id });
  } catch (error) {
    console.error('Qdrant upsert error:', error);
    return res.status(500).json({ message: 'Failed to save to Qdrant', error: error?.message || String(error) });
  }
};


export const listDocuments = async (req, res) => {
  try {
    await ensureCollectionExists();

    const { limit = 20, offset } = req.query;
    const scrollRequest = {
      limit: Number(limit) || 20,
      with_payload: true,
      with_vectors: false,
    };
    if (offset) scrollRequest.offset = offset;

    const result = await qdrantClient.scroll(COLLECTION_NAME, scrollRequest);
    return res.status(200).json(result);
  } catch (error) {
    console.error('Qdrant list error:', error);
    return res.status(500).json({ message: 'Failed to list documents', error: error?.message || String(error) });
  }
};

export const getDocumentById = async (req, res) => {
  try {
    await ensureCollectionExists();

    const { id } = req.params;
    const ids = [isNaN(Number(id)) ? id : Number(id)];
    const result = await qdrantClient.retrieve(COLLECTION_NAME, {
      ids,
      with_payload: true,
      with_vectors: false,
    });
    if (!result || result.length === 0) {
      return res.status(404).json({ message: 'Not found' });
    }
    return res.status(200).json(result[0]);
  } catch (error) {
    console.error('Qdrant retrieve error:', error);
    return res.status(500).json({ message: 'Failed to retrieve document', error: error?.message || String(error) });
  }
};

export const searchDocuments = async (req, res) => {
  try {
    await ensureCollectionExists();

    const { query, limit = 5 } = req.body || {};
    if (!query) {
      return res.status(400).json({ message: 'query is required' });
    }
    const vector = fakeEmbed(String(query));

    const result = await qdrantClient.search(COLLECTION_NAME, {
      vector,
      limit: Number(limit) || 5,
      with_payload: true,
      with_vectors: false,
    });
    return res.status(200).json(result);
  } catch (error) {
    console.error('Qdrant search error:', error);
    return res.status(500).json({ message: 'Failed to search documents', error: error?.message || String(error) });
  }
};

export const fetchAllDocuments = async (req, res) => {
  try {
    await ensureCollectionExists();

    let offset = undefined;
    let allPoints = [];
    let hasMore = true;

    while (hasMore) {
      const result = await qdrantClient.scroll(COLLECTION_NAME, {
        limit: 100, // You can adjust the batch size
        offset,
        with_payload: true,
        with_vectors: false,
      });
      allPoints = allPoints.concat(result.points);
      offset = result.next_page_offset;
      hasMore = !!offset;
    }

    return res.status(200).json({ points: allPoints });
  } catch (error) {
    console.error('Qdrant fetchAllDocuments error:', error);
    return res.status(500).json({ message: 'Failed to fetch all documents', error: error?.message || String(error) });
  }
};

export const editDocument = async (req, res) => {
  try {
    await ensureCollectionExists();

    const { id } = req.params;
    const { title, description } = req.body || {};
    if (!title || !description) {
      return res.status(400).json({ message: 'title and description are required' });
    }

    // Simple embedding from concatenated text
    const text = `${title}\n\n${description}`;
    const vector = fakeEmbed(text);

    const point = {
      id: isNaN(Number(id)) ? id : Number(id),
      vector,
      payload: { title, description },
    };

    await qdrantClient.upsert(COLLECTION_NAME, { points: [point] });

    return res.status(200).json({ message: 'Document updated', id: point.id });
  } catch (error) {
    console.error('Qdrant edit error:', error);
    return res.status(500).json({ message: 'Failed to update document', error: error?.message || String(error) });
  }
};

export const deleteDocument = async (req, res) => {
  try {
    await ensureCollectionExists();

    const { id } = req.params;
    const pointId = isNaN(Number(id)) ? id : Number(id);

    await qdrantClient.delete(COLLECTION_NAME, { points: [pointId] });

    return res.status(200).json({ message: 'Document deleted', id: pointId });
  } catch (error) {
    console.error('Qdrant delete error:', error);
    return res.status(500).json({ message: 'Failed to delete document', error: error?.message || String(error) });
  }
};


