
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { CropDiagnosis } from "../types";
import { SYSTEM_INSTRUCTION } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeCropDisease = async (
  base64Image: string,
  languageName: string
): Promise<CropDiagnosis> => {
  const model = ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Image,
          },
        },
        {
          text: `Please analyze this crop image and provide the diagnosis in ${languageName}. 
          Return a JSON object containing cropName, diseaseName, confidence (0-1), description, symptoms (array), causes (array), solutions (object with organic and chemical arrays), and prevention (array).`
        }
      ],
    },
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          cropName: { type: Type.STRING },
          diseaseName: { type: Type.STRING },
          confidence: { type: Type.NUMBER },
          description: { type: Type.STRING },
          symptoms: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          causes: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          solutions: {
            type: Type.OBJECT,
            properties: {
              organic: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              chemical: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ["organic", "chemical"]
          },
          prevention: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["cropName", "diseaseName", "confidence", "description", "symptoms", "causes", "solutions", "prevention"]
      }
    }
  });

  const response: GenerateContentResponse = await model;
  const resultText = response.text;
  
  if (!resultText) {
    throw new Error("No response from AI model");
  }

  try {
    return JSON.parse(resultText) as CropDiagnosis;
  } catch (err) {
    console.error("JSON parsing error:", err);
    throw new Error("Failed to parse diagnosis result");
  }
};
