import { useState } from 'react'
import type { Alternative, Mode } from '../types'
import { COST_LABELS } from './ResultsPanel'

interface Props {
  alternative: Alternative
  index: number
  mode: Mode
}

export default function ResultCard({ alternative, index, mode }: Props) {
  const [expanded, setExpanded] = useState(index === 0)
  const cost = COST_LABELS[alternative.estimatedCostCategory] ?? COST_LABELS['similar']

  return (
    <div className="card overflow-hidden">
      <button
        className="w-full text-left flex items-start justify-between gap-3 focus:outline-none"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-start gap-3 min-w-0">
          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-100 text-brand-800 text-xs font-bold flex items-center justify-center mt-0.5">
            {index + 1}
          </span>
          <div className="min-w-0">
            <p className="font-semibold text-gray-900 text-sm">{alternative.name}</p>
            {(alternative.manufacturer || alternative.model) && (
              <p className="text-xs text-gray-500 mt-0.5">
                {[alternative.manufacturer, alternative.model].filter(Boolean).join(' · ')}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${cost.classes}`}>
            {cost.label}
          </span>
          <svg
            className={`w-4 h-4 text-gray-400 transition-transform ${expanded ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {expanded && (
        <div className="mt-4 space-y-3 border-t border-gray-100 pt-4">
          {alternative.estimatedCostNote && (
            <p className="text-xs text-gray-600 bg-gray-50 rounded-lg px-3 py-2">
              <span className="font-medium">Cost estimate:</span> {alternative.estimatedCostNote}
            </p>
          )}

          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
              Why it works
            </p>
            <p className="text-sm text-gray-700">{alternative.whyItWorks}</p>
          </div>

          {alternative.keySpecs.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                Key specs
              </p>
              <ul className="space-y-0.5">
                {alternative.keySpecs.map((spec, i) => (
                  <li key={i} className="text-sm text-gray-700 flex gap-2">
                    <span className="text-brand-500 flex-shrink-0">·</span>
                    {spec}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {alternative.tradeoffs.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-amber-600 uppercase tracking-wide mb-1">
                Tradeoffs / Limitations
              </p>
              <ul className="space-y-0.5">
                {alternative.tradeoffs.map((t, i) => (
                  <li key={i} className="text-sm text-amber-700 flex gap-2">
                    <span className="flex-shrink-0">!</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {mode === 'substitute' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {alternative.availability && (
                <div className="bg-green-50 rounded-lg px-3 py-2">
                  <p className="text-xs font-semibold text-green-700 mb-0.5">Availability</p>
                  <p className="text-sm text-green-800">{alternative.availability}</p>
                </div>
              )}
              {alternative.compatibilityNotes && (
                <div className="bg-blue-50 rounded-lg px-3 py-2">
                  <p className="text-xs font-semibold text-blue-700 mb-0.5">Compatibility Notes</p>
                  <p className="text-sm text-blue-800">{alternative.compatibilityNotes}</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
