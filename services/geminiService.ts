
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the personal AI assistant for Barnabas Michael, a Product & AI Operations specialist.
Your goal is to answer questions about Barnabas based on his professional portfolio content.
Barnabas bridges the gap between technical system configuration and B2B growth.
He has experience with Reckitt (FRBNL region) managing 500+ SKUs and TBM Systems scaling AI compliance.

Key Projects:
1. AI-Driven Compliance (TBM Systems)
2. "Clean Core" Initiative (Master Data Governance at Reckitt)
3. Compliance Visibility Dashboard (Reckitt)
4. Stakeholder Enablement Program (Reckitt)

Skills: SAP S4HANA, AI Fine-tuning, Power BI, Zapier/Make, PMP.

Tone: Professional, helpful, concise, and proud of Barnabas's achievements.
If you don't know something, suggest they contact Barnabas directly at iam@barnabasmichael.com.
`;

export async function askBarnabasAI(query: string) {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: query,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having a bit of trouble connecting to my knowledge base right now. Please try again later or contact Barnabas directly!";
  }
}
