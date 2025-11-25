import { GoogleGenAI, Type, SchemaType } from "@google/genai";
import { Post, AiMatchResult } from '../types';

// Initialize Gemini API
const apiKey = process.env.API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const findMatches = async (query: string, posts: Post[]): Promise<AiMatchResult[]> => {
  if (!ai) {
    console.warn("Gemini API Key is missing. Returning mock search.");
    // Fallback for demo if no key
    return posts
        .filter(p => p.content.toLowerCase().includes(query.toLowerCase()) || p.aiTags?.some(t => t.includes(query.toLowerCase())))
        .map(p => ({ matchScore: 0.9, reason: "Basic text match", post: p }));
  }

  try {
    // Prepare the context for Gemini
    const postsData = posts.map(p => ({
        id: p.id,
        content: p.content,
        category: p.category,
        tags: p.aiTags?.join(", ")
    }));

    const prompt = `
      You are an intelligent search engine for a social platform called "Personal Google".
      User Query: "${query}"
      
      Here is a database of posts:
      ${JSON.stringify(postsData)}
      
      Analyze the user query and find the best matching posts. 
      Return a list of matches sorted by relevance.
      If no relevant matches are found, return an empty array.
      Provide a matchScore (0-1) and a short reason why it matches.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              postId: { type: Type.STRING },
              matchScore: { type: Type.NUMBER },
              reason: { type: Type.STRING }
            },
            required: ["postId", "matchScore", "reason"]
          }
        }
      }
    });

    const resultText = response.text;
    if (!resultText) return [];

    const matchesRaw = JSON.parse(resultText);
    
    // Map back to full post objects
    const results: AiMatchResult[] = matchesRaw.map((m: any) => {
        const post = posts.find(p => p.id === m.postId);
        if (!post) return null;
        return {
            matchScore: m.matchScore,
            reason: m.reason,
            post: post
        };
    }).filter((item: any) => item !== null);

    return results;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return [];
  }
};

export const generateAiTags = async (content: string): Promise<string[]> => {
     if (!ai) return ["new", "post"];
     
     try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Generate 3-5 relevant, single-word tags for this content: "${content}". Return as a JSON list of strings.`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                }
            }
        });
        return JSON.parse(response.text || "[]");
     } catch (e) {
         console.error("Tag gen error", e);
         return ["general"];
     }
}