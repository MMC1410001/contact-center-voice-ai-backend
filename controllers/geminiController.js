import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY, // Make sure to set GEMINI_API_KEY in your .env
});

export const getGeminiSummary = async (req, res) => {
  const { prompt } = req.body;
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });
    // The response structure may vary, adjust as needed
    const summary = response.text || 'No summary generated.';
    res.json({ summary });
  } catch (err) {
    res.status(500).json({ error: 'Failed to get summary from Gemini API' });
  }
};