import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY is missing from environment variables");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateConceptArt = async (prompt: string): Promise<string> => {
  const ai = getClient();
  
  // Enhanced prompt to ensure clothing/fashion concept context
  const enhancedPrompt = `Conceptual fashion design, streetwear style, t-shirt print design, high quality, vector art style, isolated on black background. The design should feature: ${prompt}. Make it vibrant, neon, cyberpunk aesthetic suitable for the brand 'Boros Vision'.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image', // Using flash image for speed and efficiency
      contents: {
        parts: [
          { text: enhancedPrompt }
        ]
      },
      config: {
        imageConfig: {
            aspectRatio: "1:1",
        }
      }
    });

    // Iterate to find the image part
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    
    throw new Error("No image data found in response");
  } catch (error) {
    console.error("Error generating concept art:", error);
    throw error;
  }
};