import { Router } from "express";
import { GoogleGenAI } from "@google/genai";
import { buildPrompt, validateParams, AVAILABLE_TONES, AVAILABLE_LENGTHS } from "../utils/promptBuilder.js";

const router = Router();

// Lazy initialize Gemini AI client
let ai = null;
function getAI() {
  if (!ai) {
    ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
  return ai;
}

/**
 * POST /api/generate
 * Generates a LinkedIn post based on provided parameters
 */
router.post("/", async (req, res) => {
  try {
    const { tone, audience, topic, length } = req.body;

    // Validate input parameters
    const validation = validateParams({ tone, audience, topic, length });
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        error: "Validation failed",
        details: validation.errors
      });
    }

    // Check if API key is configured
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        success: false,
        error: "API key not configured. Please set GEMINI_API_KEY in your .env file."
      });
    }

    // Build the prompt
    const prompt = buildPrompt({ tone, audience, topic, length });

    // Call Gemini API
    const response = await getAI().models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const generatedPost = response.text;

    if (!generatedPost || generatedPost.trim().length === 0) {
      throw new Error("Empty response from AI model");
    }

    res.json({
      success: true,
      post: generatedPost.trim(),
      metadata: {
        tone: tone || "professional",
        audience: audience || "professionals and industry peers",
        topic,
        length: length || "medium",
        generatedAt: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error("Generation error:", error);

    // Handle specific error types
    if (error.message?.includes("API_KEY") || error.message?.includes("API key")) {
      return res.status(500).json({
        success: false,
        error: "API configuration error. Please check your Gemini API key."
      });
    }

    if (error.message?.includes("429") || error.message?.includes("quota")) {
      return res.status(429).json({
        success: false,
        error: "Rate limit exceeded. Please wait a moment and try again."
      });
    }

    res.status(500).json({
      success: false,
      error: "Failed to generate post. Please try again.",
      details: process.env.NODE_ENV === "development" ? error.message : undefined
    });
  }
});

/**
 * GET /api/generate/options
 * Returns available options for tones and lengths
 */
router.get("/options", (req, res) => {
  res.json({
    tones: AVAILABLE_TONES,
    lengths: AVAILABLE_LENGTHS
  });
});

export default router;
