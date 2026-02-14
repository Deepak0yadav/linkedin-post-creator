/**
 * Builds a structured prompt for LinkedIn post generation
 * Optimized for high-quality, controllable outputs
 */

const TONE_INSTRUCTIONS = {
  professional: {
    style: "Professional",
    instruction: "Write in a polished, business-appropriate manner. Be clear and value-focused. Use industry terminology naturally. Sound credible and trustworthy without being stiff."
  },
  authoritative: {
    style: "Thought Leader",
    instruction: "Write as an industry expert sharing valuable insights. Use data, research, or experience to support your points. Sound confident and knowledgeable. Demonstrate deep expertise."
  },
  friendly: {
    style: "Conversational",
    instruction: "Write like you're talking to a friend over coffee. Be warm and relatable. Use 'you' and 'we'. Share personal touches. Keep it light but valuable."
  },
  inspirational: {
    style: "Inspirational",
    instruction: "Write to motivate and uplift. Use powerful, emotional language. Paint a vision of what's possible. Make readers feel energized and hopeful about the future."
  },
  educational: {
    style: "Educational",
    instruction: "Write to teach and inform. Break down complex ideas simply. Use examples and analogies. Focus on practical takeaways readers can apply immediately."
  },
  bold: {
    style: "Bold & Provocative",
    instruction: "Challenge conventional thinking. Take a strong, possibly controversial stance. Be direct and confident. Make readers question their assumptions."
  },
  storytelling: {
    style: "Storytelling",
    instruction: "Lead with a compelling story or anecdote. Use vivid details and emotions. Build narrative tension. Connect the story to a broader insight or lesson."
  }
};

const LENGTH_CONFIG = {
  short: { target: "80-120 words", min: 80 },
  medium: { target: "150-200 words", min: 150 },
  long: { target: "280-350 words", min: 280 }
};

/**
 * Constructs a high-quality prompt for LinkedIn post generation
 */
export function buildPrompt({ tone, audience, topic, length }) {
  const selectedTone = tone || "professional";
  const selectedAudience = audience || "professionals in my network";
  const selectedTopic = topic || "industry insights";
  const selectedLength = length || "medium";

  const toneConfig = TONE_INSTRUCTIONS[selectedTone] || TONE_INSTRUCTIONS.professional;
  const lengthConfig = LENGTH_CONFIG[selectedLength] || LENGTH_CONFIG.medium;

  return `You are a LinkedIn content expert. Write a post about: "${selectedTopic}"

TARGET AUDIENCE: ${selectedAudience}

VOICE/TONE: ${toneConfig.style}
${toneConfig.instruction}

LENGTH: ${lengthConfig.target} (minimum ${lengthConfig.min} words)

STRUCTURE:
1. HOOK - Start with a bold statement, surprising insight, or thought-provoking question that stops the scroll
2. BODY - Share 2-3 key insights or points, each with specific examples or observations
3. TAKEAWAY - What should the reader learn or do differently?
4. CLOSE - End with a question or call-to-action that invites engagement

RULES:
- Write in first person
- Use short paragraphs (1-2 sentences each)
- Add blank lines between paragraphs for readability
- Sound human and authentic, not corporate
- No hashtags
- No emojis

Write the LinkedIn post now:`;
}

/**
 * Validates the input parameters
 */
export function validateParams({ tone, audience, topic, length }) {
  const errors = [];
  const validTones = Object.keys(TONE_INSTRUCTIONS);
  const validLengths = Object.keys(LENGTH_CONFIG);

  if (tone && !validTones.includes(tone)) {
    errors.push(`Invalid tone. Must be one of: ${validTones.join(", ")}`);
  }

  if (length && !validLengths.includes(length)) {
    errors.push(`Invalid length. Must be one of: ${validLengths.join(", ")}`);
  }

  if (!topic || topic.trim().length < 3) {
    errors.push("Topic is required and must be at least 3 characters");
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

export function getMinWords(length) {
  const config = LENGTH_CONFIG[length] || LENGTH_CONFIG.medium;
  return config.min;
}

export const AVAILABLE_TONES = Object.keys(TONE_INSTRUCTIONS);
export const AVAILABLE_LENGTHS = Object.keys(LENGTH_CONFIG);
