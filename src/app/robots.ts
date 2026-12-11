import type { MetadataRoute } from "next";
import { site } from "@/data/site";

/**
 * Alles mag gevonden worden, ook door AI-zoekmachines en -assistenten (zoekbots en bots die namens een gebruiker een pagina openen).
 * Willen we later geen trainingsdata meer leveren, dan gaat het om GPTBot, ClaudeBot, Google-Extended, Applebot-Extended en CCBot.
 */
const ai = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
  "Bingbot",
  "DuckAssistBot",
  "Meta-ExternalAgent",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }, ...ai.map((userAgent) => ({ userAgent, allow: "/" }))],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
