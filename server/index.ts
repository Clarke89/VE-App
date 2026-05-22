import express from 'express'
import cors from 'cors'
import Anthropic from '@anthropic-ai/sdk'
import { buildVEPrompt, buildSubstitutePrompt } from './prompts.js'
import type { AnalysisRequest } from '../src/types.js'

const app = express()
const port = parseInt(process.env.PORT ?? '3001', 10)

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

app.use(cors())
app.use(express.json())

app.post('/api/analyze', async (req, res) => {
  const body = req.body as AnalysisRequest

  if (!body.name?.trim()) {
    return res.status(400).json({ error: 'Product name is required.' })
  }

  if (body.mode !== 've' && body.mode !== 'substitute') {
    return res.status(400).json({ error: 'Invalid mode.' })
  }

  const prompt = body.mode === 've'
    ? buildVEPrompt(body)
    : buildSubstitutePrompt(body)

  try {
    const message = await client.messages.create({
      model: 'claude-opus-4-7',
      max_tokens: 2048,
      system: 'You are an expert construction cost consultant. Always respond with valid JSON only — no markdown, no prose, no code fences.',
      messages: [{ role: 'user', content: prompt }],
    })

    const textContent = message.content.find((c) => c.type === 'text')
    if (!textContent || textContent.type !== 'text') {
      return res.status(500).json({ error: 'No text response from AI.' })
    }

    let parsed
    try {
      // Strip any accidental markdown code fences before parsing
      const cleaned = textContent.text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```\s*$/, '').trim()
      parsed = JSON.parse(cleaned)
    } catch {
      console.error('Failed to parse AI response:', textContent.text)
      return res.status(500).json({ error: 'AI returned an unexpected format. Please try again.' })
    }

    return res.json(parsed)
  } catch (err: unknown) {
    console.error('Anthropic API error:', err)
    const message = err instanceof Error ? err.message : 'Unknown error'
    return res.status(500).json({ error: `AI service error: ${message}` })
  }
})

app.listen(port, () => {
  console.log(`VE Finder API running on http://localhost:${port}`)
})
