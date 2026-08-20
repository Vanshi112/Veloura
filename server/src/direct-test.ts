import dotenv from "dotenv";
dotenv.config();

import { GoogleGenAI } from "@google/genai";

async function main() {
  console.log(process.env.GEMINI_API_KEY?.slice(0, 10));

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY!,
  });

  const res = await ai.models.generateContent({
model: "models/gemini-3.5-flash",
    contents: "Reply with only Hello",
  });

  console.log(res.text);
}

main().catch(console.error);