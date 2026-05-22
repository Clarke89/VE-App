import { useState } from 'react'
import type { Mode, AnalysisResult, AnalysisRequest } from './types'
import Header from './components/Header'
import ModeToggle from './components/ModeToggle'
import SpecForm from './components/SpecForm'
import ResultsPanel from './components/ResultsPanel'

export default function App() {
  const [mode, setMode] = useState<Mode>('ve')
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(req: AnalysisRequest) {
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(req),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error || `Server error ${res.status}`)
      }

      const data: AnalysisResult = await res.json()
      setResult(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.')
    } finally {
      setLoading(false)
    }
  }

  function handleModeChange(newMode: Mode) {
    setMode(newMode)
    setResult(null)
    setError(null)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8 space-y-6">
        <ModeToggle mode={mode} onChange={handleModeChange} />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
          <div className="lg:col-span-2">
            <SpecForm mode={mode} onSubmit={handleSubmit} loading={loading} />
          </div>

          <div className="lg:col-span-3">
            <ResultsPanel
              mode={mode}
              result={result}
              loading={loading}
              error={error}
            />
          </div>
        </div>
      </main>

      <footer className="text-center py-4 text-xs text-gray-400 border-t border-gray-200">
        Suggestions are AI-generated. Always verify with manufacturer datasheets and local codes before specifying.
      </footer>
    </div>
  )
}
