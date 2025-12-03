import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateReleaseDescription = async (
  title: string,
  artist: string,
  genre: string,
  album: string
): Promise<string> => {
  try {
    const prompt = `Write a compelling, short (max 3 sentences) press release description or Spotify "About" blurb for a new music release.
    
    Track Title: ${title}
    Artist: ${artist}
    Album: ${album}
    Genre: ${genre}
    
    Make it sound professional, hype, and suitable for a music streaming profile.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Could not generate description.";
  } catch (error) {
    console.error("Gemini generation error:", error);
    return "Enter a description for your release...";
  }
};

export const analyzeCoverArt = async (file: File): Promise<string> => {
  try {
    // Convert File to base64
    const base64Data = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            const result = reader.result as string;
            // Remove data:image/png;base64, prefix
            const base64 = result.split(',')[1];
            resolve(base64);
        };
        reader.onerror = error => reject(error);
    });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash', // Flash models are good for vision tasks
      contents: {
        parts: [
            {
                inlineData: {
                    mimeType: file.type,
                    data: base64Data
                }
            },
            {
                text: "Analyze this album cover art. Give me a 1 sentence aesthetic description and confirm if it looks high quality enough for Spotify."
            }
        ]
      }
    });

    return response.text || "Analysis failed.";

  } catch (error) {
    console.error("Gemini vision error:", error);
    return "Could not analyze image.";
  }
}
