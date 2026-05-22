import type { Mode, AnalysisResult, CostCategory } from '../types'
import ResultCard from './ResultCard'

interface Props {
  mode: Mode
  result: AnalysisResult | null
  loading: boolean
  error: string | null
}

const COST_LABELS: Record<CostCategory, { label: string; classes: string }> = {
  'much-lower': { label: 'Much Lower Cost', classes: 'bg-green-100 text-green-800' },
  lower: { label: 'Lower Cost', classes: 'bg-emerald-100 text-emerald-800' },
  similar: { label: 'Similar Cost', classes: 'bg-blue-100 text-blue-800' },
  higher: { label: 'Higher Cost', classes: 'bg-amber-100 text-amber-800' },
}

export { COST_LABELS }

export default function ResultsPanel({ mode, result, loading, error }: Props) {
  if (loading) {
    return (
      <div className="card flex flex-col items-center justify-center py-16 text-gray-400">
        <svg className="animate-spin h-8 w-8 mb-4 text-brand-500" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
        </svg>
        <p className="text-sm font-medium">
          {mode === 've' ? 'Finding value engineering alternatives…' : 'Searching for substitutes…'}
        </p>
        <p className="text-xs mt-1">This usually takes 10–20 seconds</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="card border-red-200 bg-red-50">
        <div className="flex items-start gap-3">
          <span className="text-red-500 text-xl flex-shrink-0">!</span>
          <div>
            <p className="font-semibold text-red-800 text-sm">Something went wrong</p>
            <p className="text-sm text-red-700 mt-0.5">{error}</p>
          </div>
        </div>
      </div>
    )
  }

  if (!result) {
    return (
      <div className="card border-dashed flex flex-col items-center justify-center py-16 text-gray-400">
        <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mb-4">
          <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12c0-3.866-3.134-7-7-7S5.5 8.134 5.5 12s3.134 7 7 7 7-3.134 7-7z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6M12 9v6" />
          </svg>
        </div>
        <p className="text-sm font-medium">Fill in the form to get started</p>
        <p className="text-xs mt-1 text-center max-w-xs">
          Enter a product name and description, then click the button to find{' '}
          {mode === 've' ? 'value engineering alternatives' : 'substitute products'}.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {result.summary && (
        <div className="card bg-brand-50 border-brand-200">
          <p className="text-sm text-brand-800 font-medium">{result.summary}</p>
        </div>
      )}

      <div className="space-y-3">
        {result.alternatives.map((alt, i) => (
          <ResultCard key={i} alternative={alt} index={i} mode={mode} />
        ))}
      </div>

      {result.considerations.length > 0 && (
        <div className="card">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">Design Team Considerations</h3>
          <ul className="space-y-1">
            {result.considerations.map((c, i) => (
              <li key={i} className="text-sm text-gray-600 flex gap-2">
                <span className="text-gray-400 flex-shrink-0 mt-0.5">•</span>
                {c}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
