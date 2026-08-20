import dotenv from "dotenv";
dotenv.config();
import path from "path";

import fs from "fs";
import { GoogleGenAI } from "@google/genai";

async function main() {
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY!,
  });

const image = fs.readFileSync(
  path.join(process.cwd(), "debug-upload.jpg")
);

  const response = await ai.models.generateContent({
    model: "models/gemini-3.5-flash",
    contents: [
      {
        inlineData: {
          mimeType: "image/jpeg",
          data: image.toString("base64"),
        },
      },
      {
        text: "What clothing item is this? Reply in one sentence.",
      },
    ],
  });

  console.log(response.text);
}

main().catch(console.error);