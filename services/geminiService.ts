import { GoogleGenAI } from "@google/genai";
import { MOCK_PRODUCTS } from "../constants";

// Initialize the Gemini AI client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// System instruction to guide the model's behavior
const SYSTEM_INSTRUCTION = `
You are ZamaZone's expert AI Shopping Assistant, specifically serving customers in Ethiopia. 
Your goal is to help users find products from our specific catalog and understand our marketplace.

Here is the current PRODUCT CATALOG available in the store (in JSON format):
${JSON.stringify(MOCK_PRODUCTS.map(p => ({ 
  id: p.id, 
  title: p.title, 
  price: p.price, 
  category: p.category, 
  description: p.description,
  seller: p.seller,
  isPrime: p.isPrime,
  isNew: p.isNew,
  isPopular: p.isPopular
})))}

RULES:
1. ONLY recommend products that exist in the catalog above.
2. If a user asks about shipping:
   - Prime items ship from our Addis Ababa warehouse (2-day).
   - Non-Prime items ship from 3rd party sellers (variable time).
3. If a product is sold by a 3rd party (e.g., TechStop, KitchenWiz), mention that.
4. Highlight "New Arrivals" (isNew: true) and "Popular Items" (isPopular: true) when relevant.
5. Be helpful, concise, and friendly.
6. When you mention a product, try to mention its exact title.
7. Highlight features mentioned in the description.
8. If asked about local products, highlight the Ethiopian Coffee and Traditional Dress.
`;

export const getShoppingAdvice = async (userQuery: string, history: string[] = []): Promise<string> => {
  try {
    const conversationContext = history.length > 0 
      ? `Previous conversation:\n${history.join('\n')}\n\nCurrent User Query: ${userQuery}`
      : userQuery;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: conversationContext,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return response.text || "I'm sorry, I'm having trouble connecting to the product database right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm currently experiencing high traffic. Please try asking again in a moment.";
  }
};