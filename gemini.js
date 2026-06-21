import { GoogleGenAI } from "@google/genai";
const ai = new GoogleGenAI({
apiKey:"AQ.Ab8RN6KZtUKJBVi6c8ssiFTD7V_5MMMS3OusvNEyYqNcvzxn7A"
});

async function main() {
  const responseStream = await ai.models.generateContentStream({
    model: "gemini-3.5-flash",
    contents: "Explain how LLM works in detail",
  });

  for await (const chunk of responseStream) {
    process.stdout.write(chunk.text);
  }
}

main();