import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

interface ModelInfo {
  name: string;
  supportedGenerationMethods: string[];
}

/** Lista los modelos de generación de texto disponibles para la API key configurada. */
async function listChatModels(): Promise<void> {
  const apiKey = process.env.GOOGLE_GENAI_API_KEY;
  if (!apiKey) {
    console.error("No se encontró GOOGLE_GENAI_API_KEY en .env.local");
    process.exitCode = 1;
    return;
  }

  const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models", {
    headers: { "x-goog-api-key": apiKey },
  });
  const data = (await response.json()) as { models?: ModelInfo[]; error?: unknown };

  if (!response.ok || !data.models) {
    console.error("Error consultando modelos:", data.error ?? data);
    process.exitCode = 1;
    return;
  }

  console.log("Modelos de chat disponibles para tu clave:");
  data.models
    .filter((model) => model.supportedGenerationMethods.includes("generateContent"))
    .forEach((model) => console.log(`- ${model.name.replace("models/", "")}`));
}

listChatModels().catch((error) => {
  console.error("Falló la conexión:", error);
  process.exitCode = 1;
});
