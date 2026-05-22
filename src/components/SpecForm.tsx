import { useState, type FormEvent } from 'react'
import type { Mode, AnalysisRequest } from '../types'
import { CSI_DIVISIONS } from '../types'

interface Props {
  mode: Mode
  onSubmit: (req: AnalysisRequest) => void
  loading: boolean
}

export default function SpecForm({ mode, onSubmit, loading }: Props) {
  const [name, setName] = useState('')
  const [manufacturer, setManufacturer] = useState('')
  const [model, setModel] = useState('')
  const [csiDivision, setCsiDivision] = useState('')
  const [description, setDescription] = useState('')
  const [currentCost, setCurrentCost] = useState('')
  const [targetSavings, setTargetSavings] = useState('')
  const [nameError, setNameError] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!name.trim()) {
      setNameError('Product name is required.')
      return
    }
    setNameError('')
    onSubmit({
      mode,
      name: name.trim(),
      manufacturer: manufacturer.trim() || undefined,
      model: model.trim() || undefined,
      csiDivision: csiDivision || undefined,
      description: description.trim(),
      currentCost: currentCost.trim() || undefined,
      targetSavings: targetSavings.trim() || undefined,
    })
  }

  const isVE = mode === 've'

  return (
    <form onSubmit={handleSubmit} className="card space-y-4">
      <h2 className="font-semibold text-gray-800 text-sm uppercase tracking-wide">
        Specified Item
      </h2>

      <div>
        <label className="label" htmlFor="name">
          Product / Material Name <span className="text-red-500">*</span>
        </label>
        <input
          id="name"
          type="text"
          className="input-field"
          placeholder="e.g. Aluminum storefront system"
          value={name}
          onChange={(e) => { setName(e.target.value); setNameError('') }}
        />
        {nameError && <p className="mt-1 text-xs text-red-500">{nameError}</p>}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label" htmlFor="manufacturer">
            Manufacturer
          </label>
          <input
            id="manufacturer"
            type="text"
            className="input-field"
            placeholder="e.g. Kawneer"
            value={manufacturer}
            onChange={(e) => setManufacturer(e.target.value)}
          />
        </div>
        <div>
          <label className="label" htmlFor="model">
            Model / Part No.
          </label>
          <input
            id="model"
            type="text"
            className="input-field"
            placeholder="e.g. 1600 Series"
            value={model}
            onChange={(e) => setModel(e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className="label" htmlFor="csi">
          CSI Division
        </label>
        <select
          id="csi"
          className="input-field"
          value={csiDivision}
          onChange={(e) => setCsiDivision(e.target.value)}
        >
          <option value="">— Select division (optional) —</option>
          {CSI_DIVISIONS.map((d) => (
            <option key={d.value} value={d.value}>
              {d.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="label" htmlFor="description">
          Specifications / Description
        </label>
        <textarea
          id="description"
          className="input-field resize-none"
          rows={4}
          placeholder="Paste key specs, performance requirements, finish, dimensions, code requirements, etc."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label" htmlFor="cost">
            Current Unit Cost
          </label>
          <input
            id="cost"
            type="text"
            className="input-field"
            placeholder="e.g. $85/SF"
            value={currentCost}
            onChange={(e) => setCurrentCost(e.target.value)}
          />
        </div>
        {isVE && (
          <div>
            <label className="label" htmlFor="savings">
              Target Savings
            </label>
            <input
              id="savings"
              type="text"
              className="input-field"
              placeholder="e.g. 20%"
              value={targetSavings}
              onChange={(e) => setTargetSavings(e.target.value)}
            />
          </div>
        )}
      </div>

      <button type="submit" className="btn-primary w-full justify-center" disabled={loading}>
        {loading ? (
          <>
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            Analyzing...
          </>
        ) : isVE ? (
          'Find VE Alternatives'
        ) : (
          'Find Substitutes'
        )}
      </button>
    </form>
  )
}
