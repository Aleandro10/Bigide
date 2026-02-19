import { GoogleGenAI } from "@google/genai";
import { SupportedLanguage } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Simulates code execution by asking the LLM to act as an interpreter/compiler.
 * We use 'gemini-3-flash-preview' for speed and efficiency in this "runner" task.
 */
export const executeCode = async (
  language: SupportedLanguage,
  code: string,
  stdin: string
): Promise<string> => {
  try {
    const prompt = `
      Act as a strict, professional ${language} compiler and execution engine.
      
      Here is the source code:
      \`\`\`${language}
      ${code}
      \`\`\`

      Here is the Standard Input (stdin):
      \`\`\`text
      ${stdin}
      \`\`\`

      Instructions:
      1. Compile and execute the code (simulate it faithfully).
      2. If there are compilation errors, output ONLY the error messages in a format typical for that language's compiler.
      3. If execution is successful, output ONLY the Standard Output (stdout).
      4. Do not add any markdown formatting, explanations, or wrappers (like \`\`\`) to the final output. Raw text only.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "No output returned.";
  } catch (error) {
    console.error("Gemini Execution Error:", error);
    throw new Error("System Error: Unable to reach the execution engine.");
  }
};

/**
 * Analyzes code for bugs and improvements using a more capable model.
 * We use 'gemini-3-pro-preview' for deeper reasoning capabilities.
 */
export const analyzeCode = async (
  language: SupportedLanguage,
  code: string
): Promise<string> => {
  try {
    const prompt = `
      You are a senior software engineer acting as an AI debugger.
      Analyze the following ${language} code for bugs, performance issues, or best practice violations.

      Code:
      \`\`\`${language}
      ${code}
      \`\`\`

      Provide a concise analysis followed by the corrected code block.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
    });

    return response.text || "No analysis generated.";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("System Error: AI Agent offline.");
  }
};

/**
 * Explains the code logic and syntax to the user.
 * Helps the user understand what the compiler sees.
 */
export const explainCode = async (
  language: SupportedLanguage,
  code: string
): Promise<string> => {
  try {
    const prompt = `
      You are a helpful Computer Science teaching assistant. 
      The user needs help understanding the following ${language} code.
      
      Code:
      \`\`\`${language}
      ${code}
      \`\`\`

      Please provide:
      1. A high-level summary of what the program does.
      2. A breakdown of key components (functions, loops, important variables).
      3. If there are any obvious syntax errors that would confuse a compiler, point them out gently.
      
      Keep the explanation clear, concise, and educational.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "No explanation generated.";
  } catch (error) {
    console.error("Gemini Explanation Error:", error);
    throw new Error("System Error: AI Assistant offline.");
  }
};