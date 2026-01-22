
import { Language } from './types';

export const SUPPORTED_LANGUAGES: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'fr', name: 'French', nativeName: 'Français' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
  { code: 'vi', name: 'Vietnamese', nativeName: 'Tiếng Việt' }
];

export const SYSTEM_INSTRUCTION = `You are an expert plant pathologist and agronomist. 
Your task is to analyze the provided image of a crop and identify if it has any disease.
Provide a detailed diagnosis including the crop name, disease name (or state if healthy), 
symptoms visible, likely causes, and actionable solutions (both organic and chemical if possible).
Always respond in a helpful, supportive tone for farmers.
You MUST respond in the language specified by the user.
The output MUST be a valid JSON object matching the requested schema.`;
