import { GoogleGenAI } from '@google/genai';
import type { ResumeData } from '../types';

// Ideally this should be an environment variable. We will leave a placeholder
// for the user to provide their key or use a proxy backend.
// Note: Using the client directly in the browser exposes the API key. In a real SaaS,
// this would be done on a secure backend. For this demo, we'll configure it to accept
// a key from environment/local storage.

export const enhanceResumeData = async (
  rawText: string, 
  apiKey: string,
  targetRole: string = 'Software Engineer'
): Promise<Partial<ResumeData>> => {
  if (!apiKey) throw new Error("Google Gemini API Key is required.");

  try {
    const ai = new GoogleGenAI({ apiKey: apiKey });

    // Precise prompt to extract a strictly formatted JSON matching our interface
    const prompt = `
      You are an expert ATS resume writer. I am providing you with raw text extracted from a LinkedIn PDF or GitHub profile.
      Analyze the text and extract the professional details.
      Then, enhance the descriptions to be highly impactful, action-oriented, and tailored for a ${targetRole} role.
      
      Format the output EXACTLY as this JSON structure:
      {
        "personalDetails": {
          "name": "Full Name",
          "email": "Email Address",
          "phone": "Phone Number",
          "address": "City, Country",
          "linkedin": "LinkedIn URL",
          "github": "GitHub URL"
        },
        "summary": "Impactful 3-4 sentence professional summary",
        "experience": [
          {
            "id": "gen-exp-1", 
            "title": "Job Title", 
            "company": "Company Name", 
            "startDate": "Month Year", 
            "endDate": "Month Year", 
            "description": "Enhanced, bullet-pointed achievements."
          }
        ],
        "education": [
          {
            "id": "gen-edu-1",
            "degree": "Degree Name",
            "institution": "School",
            "startDate": "Year",
            "endDate": "Year",
            "description": ""
          }
        ],
        "skills": [
          { "id": "gen-skill-1", "name": "Skill 1" }
        ],
        "certifications": [
          { "id": "gen-cert-1", "name": "Certification Name", "issuer": "Issuer", "date": "Date" }
        ]
      }

      CRITICAL: Ensure ALL skills and ALL certifications mentioned in the text are extracted into their respective lists. Do not skip any.
      CRITICAL: Every item in 'experience', 'education', 'skills', and 'certifications' MUST have a unique 'id' (e.g., gen-edu-1, gen-edu-2).

      Raw Text:
      "${rawText}"
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const outputText = response.text;
    if (!outputText) throw new Error("No output generated from AI");
    
    const structuredData: Partial<ResumeData> = JSON.parse(outputText);
    return structuredData;

  } catch (error) {
    console.error("AI Enhancement Error:", error);
    throw new Error("Failed to process resume with AI. Please check your API key or try again.");
  }
};

export const enhanceSingleDescription = async (
    text: string,
    apiKey: string
): Promise<string> => {
    if (!apiKey) throw new Error("Google Gemini API Key is required.");

    try {
      const ai = new GoogleGenAI({ apiKey: apiKey });
      const prompt = `
        Improve exactly this bullet point/paragraph to sound highly professional, ATS-friendly, and action-oriented. 
        Return ONLY the improved text, no quotes or conversational text.
        
        Text to improve: "${text}"
      `;
  
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
      });
  
      return response.text || text;
  
    } catch (error) {
      console.error("AI text enhancement failed:", error);
      return text;
    }
}

/**
 * Specifically designed to handle the "Better Understanding / Better Result" request.
 * Takes raw GitHub and LinkedIn content and asks the AI to synthesize them into 
 * a single, high-quality professional CV data structure, removing duplicates at the AI level.
 */
export const synthesizeCombinedData = async (
  sources: { github?: string, linkedin?: string },
  apiKey: string
): Promise<Partial<ResumeData>> => {
  if (!apiKey) throw new Error("Google Gemini API Key is required.");

  try {
    const ai = new GoogleGenAI({ apiKey: apiKey });
    
    const prompt = `
      You are an expert ATS resume writer and carrier coach. 
      I am providing you with data from two sources: a GitHub profile/repositories and a LinkedIn profile.
      
      Your goal is to SYNTHESIZE these into a single, high-impact resume.
      1. Deduplicate: If an experience or skill appears in both, combine them into the most descriptive version.
      2. Professional Sync: Ensure the tone is consistent. 
      3. Narrative: Create a professional summary that bridges the gap between their open-source contributions (GitHub) and corporate experience (LinkedIn).
      
      Format the output EXACTLY as this JSON structure:
      {
        "personalDetails": {
          "name": "Full Name",
          "email": "Email Address",
          "phone": "Phone Number",
          "address": "City, Country",
          "linkedin": "LinkedIn URL",
          "github": "GitHub URL"
        },
        "summary": "Impactful synthesis of skills and experience",
        "experience": [],
        "projects": [],
        "education": [],
        "skills": [
          { "id": "syn-skill-1", "name": "Skill Name" }
        ],
        "certifications": [
          { "id": "syn-cert-1", "name": "Cert Name", "issuer": "Issuer", "date": "Date" }
        ]
      }

      CRITICAL: Extract ALL skills and ALL certifications from both sources. Removing duplicates is allowed, but ensure total coverage of the user's expertise and accomplishments.
      CRITICAL: Every item in 'experience', 'projects', 'education', 'skills', and 'certifications' MUST have a unique 'id' (e.g., syn-exp-1, syn-proj-1).

      GITHUB DATA:
      ${sources.github || 'None provided'}

      LINKEDIN DATA:
      ${sources.linkedin || 'None provided'}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const outputText = response.text;
    if (!outputText) throw new Error("Synthesis failed");
    
    return JSON.parse(outputText);

  } catch (error) {
    console.error("AI Synthesis Error:", error);
    throw error;
  }
};
