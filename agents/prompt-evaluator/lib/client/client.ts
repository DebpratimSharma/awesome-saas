import AlchemystAI from "@alchemystai/sdk";
import dotenv from "dotenv";
dotenv.config();

let cachedClient: AlchemystAI | null = null;

export function getAlchemystClient(): AlchemystAI {
  if (cachedClient) return cachedClient;

  const apiKey = process.env.ALCHEMYST_AI_API_KEY || process.env.ALCHEMYST_API_KEY || "";
  if (!apiKey) {
    throw new Error(
      "ALCHEMYST_AI_API_KEY (or ALCHEMYST_API_KEY) is not set in environment variables. " +
      "Please add it to your .env file."
    );
  }

  cachedClient = new AlchemystAI({ apiKey });
  return cachedClient;
}