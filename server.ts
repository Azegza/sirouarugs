import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini API only if API key is present to prevent console warnings on startup
  const apiKey = process.env.GEMINI_API_KEY;
  const ai = apiKey ? new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  }) : null;

  // API endpoint to search for real-world berber rugs using Google Search Grounding
  app.get("/api/live-rugs", async (req, res) => {
    try {
      const { category } = req.query;
      const searchQuery = category ? `authentic Moroccan ${category} rug` : "authentic Moroccan Berber rug";
      
      console.log(`Performing search for: ${searchQuery}`);
      
      const prompt = `Find 6 authentic real-world Moroccan Berber rugs matching "${searchQuery}" that exist on the internet.
For each rug, provide:
1. Title (or design name)
2. A detailed description in French (and an English translation) about its traditional tribal weave, patterns, and wool quality.
3. Direct, real, high-resolution image URLs from unsplash.com (e.g. 'https://images.unsplash.com/photo-...'). Make sure they are actual Unsplash images of rugs, carpets, textiles, or cozy home decors with textiles.
4. Dimensions in cm (e.g. '150 x 220 cm')
5. Traditional tribal category (e.g. Taznakht, Zanafi, Kilim, Boujad, Azilal, Beni Ourain)
6. Authentic price in MAD (between 5000 and 15000)

Return the results as a clean JSON array of objects conforming strictly to this TypeScript schema:
{
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  imageUrl: string;
  dimensions: string;
  category: string;
  priceMAD: number;
}`;

      if (!ai) {
        throw new Error("Gemini API key is not configured. Please set GEMINI_API_KEY.");
      }
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }],
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            description: "List of real Berber rugs found on the internet",
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                titleEn: { type: Type.STRING },
                description: { type: Type.STRING },
                descriptionEn: { type: Type.STRING },
                imageUrl: { type: Type.STRING },
                dimensions: { type: Type.STRING },
                category: { type: Type.STRING },
                priceMAD: { type: Type.NUMBER }
              },
              required: ["title", "titleEn", "description", "descriptionEn", "imageUrl", "dimensions", "category", "priceMAD"]
            }
          }
        }
      });

      const text = response.text;
      if (!text) {
        throw new Error("No response from Gemini API");
      }

      const rugs = JSON.parse(text);
      res.json({ success: true, rugs });
    } catch (error: any) {
      console.error("Error fetching live rugs:", error);
      res.status(500).json({ success: false, error: error.message || "Failed to fetch live rugs from the internet" });
    }
  });

  // API endpoint specifically to retrieve high-quality Unsplash image URLs of Moroccan rugs
  app.get("/api/rug-images", async (req, res) => {
    try {
      const { query } = req.query;
      const searchTerm = query ? `Moroccan ${query} rug` : "Moroccan Berber rug";
      
      const prompt = `Perform a web search to find 10 high-quality, direct Unsplash image URLs of real Moroccan ${searchTerm}. 
The URLs must start with 'https://images.unsplash.com/photo-' and be active, direct image links of rugs/carpets. 
Return ONLY a JSON array of strings containing these 10 URLs.`;

      if (!ai) {
        throw new Error("Gemini API key is not configured. Please set GEMINI_API_KEY.");
      }
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }],
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            description: "Direct Unsplash image URLs",
            items: { type: Type.STRING }
          }
        }
      });

      const text = response.text;
      if (!text) {
        throw new Error("No response from Gemini API");
      }

      const imageUrls = JSON.parse(text);
      res.json({ success: true, imageUrls });
    } catch (error: any) {
      console.error("Error fetching rug images:", error);
      res.status(500).json({ success: false, error: error.message || "Failed to fetch rug images" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
