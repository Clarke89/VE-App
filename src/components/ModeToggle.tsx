import type { Mode } from '../types'

interface Props {
  mode: Mode
  onChange: (mode: Mode) => void
}

const modes: { value: Mode; label: string; description: string }[] = [
  {
    value: 've',
    label: 'Value Engineering',
    description: 'Find cheaper alternatives that meet the same requirements',
  },
  {
    value: 'substitute',
    label: 'Find Substitutes',
    description: 'Find equivalent products when an item is out of stock or discontinued',
  },
]

export default function ModeToggle({ mode, onChange }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {modes.map((m) => (
        <button
          key={m.value}
          onClick={() => onChange(m.value)}
          className={`rounded-xl border-2 px-4 py-3 text-left transition-all focus:outline-none focus:ring-2 focus:ring-brand-500 ${
            mode === m.value
              ? 'border-brand-700 bg-brand-50 shadow-sm'
              : 'border-gray-200 bg-white hover:border-brand-300'
          }`}
        >
          <div className="flex items-center gap-2">
            <span
              className={`inline-block w-3 h-3 rounded-full flex-shrink-0 ${
                mode === m.value ? 'bg-brand-700' : 'bg-gray-300'
              }`}
            />
            <span
              className={`font-semibold text-sm ${
                mode === m.value ? 'text-brand-800' : 'text-gray-700'
              }`}
            >
              {m.label}
            </span>
          </div>
          <p className="mt-1 text-xs text-gray-500 pl-5">{m.description}</p>
        </button>
      ))}
    </div>
  )
}
