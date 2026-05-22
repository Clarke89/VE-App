import type { AnalysisRequest } from '../src/types'

function specBlock(req: AnalysisRequest): string {
  return [
    `Name: ${req.name}`,
    req.manufacturer ? `Manufacturer: ${req.manufacturer}` : null,
    req.model ? `Model/Part Number: ${req.model}` : null,
    req.csiDivision ? `CSI Division: ${req.csiDivision}` : null,
    req.description ? `Specifications/Description: ${req.description}` : null,
    req.currentCost ? `Current Unit Cost: ${req.currentCost}` : null,
  ]
    .filter(Boolean)
    .join('\n')
}

export function buildVEPrompt(req: AnalysisRequest): string {
  return `You are a senior construction value engineering consultant. A design or construction team wants cost-effective alternatives to the following specified material or product.

SPECIFIED ITEM:
${specBlock(req)}
${req.targetSavings ? `Target Cost Savings: ${req.targetSavings}` : ''}

Suggest 3–5 value engineering alternatives. Each must meet the same functional and applicable code requirements as the specified item. Consider materials, systems, or products that are genuinely used in the construction industry.

For each alternative provide:
- A specific product name or material type
- Manufacturer if a specific one is commonly used (or null if generic)
- Model if applicable (or null)
- Cost comparison category: "much-lower" (>30% savings), "lower" (10–30% savings), "similar" (<10% difference), or "higher"
- A cost note with an estimated percentage range if possible (or null)
- 3–5 key specifications or performance attributes
- A clear explanation of why it works as a VE alternative
- 1–3 genuine tradeoffs or limitations the team should consider

Also provide 2–4 high-level considerations for the design team when evaluating these VE alternatives.

Respond ONLY with valid JSON in this exact schema:
{
  "summary": "1–2 sentence summary of the VE opportunity",
  "alternatives": [
    {
      "name": "string",
      "manufacturer": "string or null",
      "model": "string or null",
      "estimatedCostCategory": "much-lower | lower | similar | higher",
      "estimatedCostNote": "string or null",
      "keySpecs": ["string"],
      "whyItWorks": "string",
      "tradeoffs": ["string"]
    }
  ],
  "considerations": ["string"]
}`
}

export function buildSubstitutePrompt(req: AnalysisRequest): string {
  return `You are a senior construction product specialist. A design or construction team has specified the following product which is out of stock or has been discontinued. They need equivalent substitutes.

SPECIFIED ITEM (unavailable):
${specBlock(req)}

Suggest 3–5 substitute products that are equivalent and actually available in the construction market. Focus on drop-in or near-drop-in replacements that meet the same performance requirements.

For each substitute provide:
- A specific product name
- Manufacturer (or null if generic)
- Model if applicable (or null)
- Cost comparison category vs specified: "much-lower", "lower", "similar", or "higher"
- A cost note if relevant (or null)
- 3–5 key specifications showing it meets the same requirements
- A clear explanation of why it's a suitable substitute
- 1–3 tradeoffs or differences to be aware of
- Availability status (e.g. "Generally in stock", "Lead time 4–6 weeks", etc.)
- Compatibility notes (dimensions, connections, finishes, code compliance, etc.)

Also provide 2–4 considerations for the design team when specifying these substitutes.

Respond ONLY with valid JSON in this exact schema:
{
  "summary": "1–2 sentence summary of the substitution situation",
  "alternatives": [
    {
      "name": "string",
      "manufacturer": "string or null",
      "model": "string or null",
      "estimatedCostCategory": "much-lower | lower | similar | higher",
      "estimatedCostNote": "string or null",
      "keySpecs": ["string"],
      "whyItWorks": "string",
      "tradeoffs": ["string"],
      "availability": "string or null",
      "compatibilityNotes": "string or null"
    }
  ],
  "considerations": ["string"]
}`
}
