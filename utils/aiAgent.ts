import { GoogleGenerativeAI } from '@google/generative-ai';
import * as dotenv from 'dotenv';
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function diagnoseFailure(errorMessage: string, testCode: string) {
  const model = genAI.getGenerativeModel({ model: 'gemini-3.8-flash' });

  const prompt = `
You are a QA automation expert. A Playwright test failed with this error:

ERROR:
${errorMessage}

TEST CODE:
${testCode}

Respond ONLY in this JSON format, no other text:
{
  "likely_cause": "short explanation of what probably went wrong",
  "suggested_fix": "short suggestion on how to fix it",
  "confidence": "high/medium/low"
}
`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();

  try {
    const cleaned = text.replace(/```json|```/g, '').trim();
    return JSON.parse(cleaned);
  } catch {
    return { likely_cause: 'Could not parse AI response', suggested_fix: text, confidence: 'low' };
  }
}