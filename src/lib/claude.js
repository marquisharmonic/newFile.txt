import Anthropic from '@anthropic-ai/sdk'

// NOTE: This exposes your API key in the client bundle.
// For production, move these calls to a serverless function (Vercel/Netlify)
// and call /api/claude from the frontend instead.
const client = new Anthropic({
  apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY,
  dangerouslyAllowBrowser: true,
})

const MODEL = 'claude-sonnet-4-6'

/**
 * Generate a personalized validation response for the user's Genesis Block.
 * Called after Phase 1 mental reset completion.
 */
export async function validateGenesisBlock({ genesisBlock, diagnosisPath }) {
  const pathLabels = {
    identity: 'IDENTITY — who they are in this AI/Web3 world',
    activation: 'ACTIVATION + ELIMINATION — what to keep vs. what to kill',
    mind: 'MIND AS MECHANISM — running their mind vs. being run by it',
  }

  const message = await client.messages.create({
    model: MODEL,
    max_tokens: 200,
    messages: [
      {
        role: 'user',
        content: `You are Marquis Alan, founder of MAEx (Marquis Alan Experience). You speak in a direct, proactive, introspective tone — never fear-mongering, always building momentum. You are reviewing someone's Genesis Block response from the Purpose Portal.

Their diagnosis path: ${pathLabels[diagnosisPath] || pathLabels.identity}

Their Genesis Block response:
"${genesisBlock}"

Write a 2-3 sentence validation response. Be specific to what they wrote. Acknowledge what's solid. Identify the one insight that will power their next phase. No filler phrases. No "Great job!" Start directly with the insight.`,
      },
    ],
  })

  return message.content[0].text
}

/**
 * Generate a personalized bridge statement for the Capacity Matrix results.
 * Called on Screen 5 with the user's full matrix data.
 */
export async function generateMatrixBridge({ skills, background, commitment, intention, diagnosisPath }) {
  const intentionLabels = {
    income: 'revenue optimization',
    impact: 'legacy building',
    identity: 'identity alignment',
  }

  const message = await client.messages.create({
    model: MODEL,
    max_tokens: 150,
    messages: [
      {
        role: 'user',
        content: `You are Marquis Alan from MAEx. Write a single punchy bridge statement (2 sentences max) connecting this executive's capacity matrix to their next action. Direct, no fluff.

Skills: ${skills}
Background domains: ${background.join(', ')}
Commitment level: ${commitment}/10
Optimizing for: ${intentionLabels[intention] || intention}
Diagnosis node: ${diagnosisPath}

Output ONLY the bridge statement. No labels, no intro.`,
      },
    ],
  })

  return message.content[0].text
}

/**
 * Generate a personalized daily check-in prompt.
 * Called on Screen 8 for the current sprint day.
 */
export async function generateDailyPrompt({ framework, day, genesisBlock, skills, intention }) {
  const frameworkLabels = {
    'identity-matrix': 'Identity Matrix (aligning who you are with what you build)',
    'destroyer-cqb': 'Destroyer + CQB (ruthless elimination, precise execution)',
    'neural-deploy': 'Neural Deploy (rewiring decision loops, executing from clarity)',
  }

  const message = await client.messages.create({
    model: MODEL,
    max_tokens: 120,
    messages: [
      {
        role: 'user',
        content: `You are Marquis Alan from MAEx. Write a single powerful check-in question for Day ${day} of a 7-day sprint.

Framework: ${frameworkLabels[framework] || framework}
Genesis Block insight: "${genesisBlock || 'not provided'}"
Core skill: ${skills || 'not specified'}
Optimizing for: ${intention || 'not specified'}

Rules:
- One question only. No preamble.
- Make it specific to Day ${day} progression (early days = foundation, mid = execution, late = results)
- Tone: direct, proactive, introspective. Never fear-based.
- Under 25 words.`,
      },
    ],
  })

  return message.content[0].text
}
