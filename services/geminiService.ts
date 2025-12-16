import { GoogleGenAI, Type } from "@google/genai";
import { FoodItem, MealPlan, UserProfile } from "../types";

// Initialize Gemini
// Note: In a real production app, ensure API key is safe.
// For this prototype, we assume process.env.API_KEY is available.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const MODEL_NAME = 'gemini-2.5-flash';

export const identifyFoodFromImage = async (base64Image: string): Promise<FoodItem[]> => {
  if (!process.env.API_KEY) {
    console.warn("No API Key provided");
    // Mock response for demo if no key
    return [{ id: 'mock-1', name: 'Grilled Chicken Salad (Mock)', calories: 350, protein: 30, carbs: 10, fat: 15 }];
  }

  try {
    const prompt = `Identify the food items in this image. Estimate the portion size visible and calculate calories and macros. Return a JSON array of items.`;
    
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
            { inlineData: { mimeType: 'image/jpeg', data: base64Image } },
            { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              calories: { type: Type.NUMBER, description: "Total calories for the portion shown" },
              protein: { type: Type.NUMBER, description: "Grams of protein" },
              carbs: { type: Type.NUMBER, description: "Grams of carbs" },
              fat: { type: Type.NUMBER, description: "Grams of fat" },
              quantity: { type: Type.STRING, description: "Estimated portion description, e.g., 1 bowl" }
            },
            required: ["name", "calories"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    
    const items = JSON.parse(text);
    return items.map((item: any, index: number) => ({
      ...item,
      id: `food-${Date.now()}-${index}`
    }));

  } catch (error) {
    console.error("Gemini Food ID Error:", error);
    throw new Error("Failed to identify food.");
  }
};

export const generateDailyMealPlan = async (profile: UserProfile, tdee: number): Promise<MealPlan> => {
  if (!process.env.API_KEY) {
     // Mock fallback
     return {
         breakfast: [{ id: '1', name: 'Oatmeal', calories: 300 }],
         lunch: [{ id: '2', name: 'Chicken Rice', calories: 600 }],
         dinner: [{ id: '3', name: 'Salmon', calories: 500 }],
         snack: [{ id: '4', name: 'Apple', calories: 80 }]
     };
  }

  try {
    const prompt = `
      Create a 1-day meal plan for a person with these details:
      Gender: ${profile.gender}
      Age: ${profile.age}
      Target Calories: ${Math.round(tdee)}
      Country/Cuisine Preference: ${profile.country}
      
      Structure: Breakfast (25%), Lunch (35%), Dinner (25%), Snack (15%).
      Prioritize protein, low oil, and availability in ${profile.country}.
    `;

    const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    breakfast: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: {type: Type.STRING}, calories: {type: Type.NUMBER} } } },
                    lunch: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: {type: Type.STRING}, calories: {type: Type.NUMBER} } } },
                    dinner: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: {type: Type.STRING}, calories: {type: Type.NUMBER} } } },
                    snack: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: {type: Type.STRING}, calories: {type: Type.NUMBER} } } },
                }
            }
        }
    });

    const text = response.text;
    if(!text) throw new Error("Empty response");

    const data = JSON.parse(text);
    // Add IDs
    const addIds = (list: any[]) => list?.map((i, idx) => ({ ...i, id: `plan-${Date.now()}-${idx}` })) || [];
    
    return {
        breakfast: addIds(data.breakfast),
        lunch: addIds(data.lunch),
        dinner: addIds(data.dinner),
        snack: addIds(data.snack),
    };

  } catch (error) {
    console.error("Gemini Planning Error:", error);
    throw new Error("Failed to generate plan.");
  }
};
