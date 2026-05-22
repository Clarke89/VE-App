export type Mode = 've' | 'substitute'

export type CostCategory = 'much-lower' | 'lower' | 'similar' | 'higher'

export interface Alternative {
  name: string
  manufacturer: string | null
  model: string | null
  estimatedCostCategory: CostCategory
  estimatedCostNote: string | null
  keySpecs: string[]
  whyItWorks: string
  tradeoffs: string[]
  availability?: string | null
  compatibilityNotes?: string | null
}

export interface AnalysisResult {
  summary: string
  alternatives: Alternative[]
  considerations: string[]
}

export interface AnalysisRequest {
  mode: Mode
  name: string
  manufacturer?: string
  model?: string
  csiDivision?: string
  description: string
  currentCost?: string
  targetSavings?: string
}

export const CSI_DIVISIONS = [
  { value: '03', label: '03 – Concrete' },
  { value: '04', label: '04 – Masonry' },
  { value: '05', label: '05 – Metals' },
  { value: '06', label: '06 – Wood, Plastics & Composites' },
  { value: '07', label: '07 – Thermal & Moisture Protection' },
  { value: '08', label: '08 – Openings (Doors & Windows)' },
  { value: '09', label: '09 – Finishes' },
  { value: '10', label: '10 – Specialties' },
  { value: '11', label: '11 – Equipment' },
  { value: '12', label: '12 – Furnishings' },
  { value: '21', label: '21 – Fire Suppression' },
  { value: '22', label: '22 – Plumbing' },
  { value: '23', label: '23 – HVAC' },
  { value: '25', label: '25 – Integrated Automation' },
  { value: '26', label: '26 – Electrical' },
  { value: '27', label: '27 – Communications' },
  { value: '28', label: '28 – Electronic Safety & Security' },
  { value: '31', label: '31 – Earthwork' },
  { value: '32', label: '32 – Exterior Improvements' },
  { value: '33', label: '33 – Utilities' },
]
