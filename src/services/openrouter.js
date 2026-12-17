import OpenAI from "openai";
import { env } from "../config/env.js";

export const openrouter = new OpenAI({
  apiKey: env.openRouterApiKey,
  baseURL: "https://openrouter.ai/api/v1",
  defaultHeaders: {
    "X-Title": "ArtMind",
  },
});