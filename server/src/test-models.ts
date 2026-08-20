import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function main() {
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY!,
  });

  const models = await ai.models.list();

  console.log("\n========== AVAILABLE MODELS ==========\n");

  for await (const model of models) {
    console.log(model.name);
  }

  console.log("\n======================================");
}

main().catch(console.error);