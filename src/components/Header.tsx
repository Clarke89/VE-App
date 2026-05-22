export default function Header() {
  return (
    <header className="bg-brand-800 text-white shadow-md">
      <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-3">
        <div className="flex-shrink-0">
          <div className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center font-bold text-lg">
            VE
          </div>
        </div>
        <div>
          <h1 className="text-lg font-bold leading-tight">VE Finder</h1>
          <p className="text-xs text-brand-100 leading-tight">
            Value Engineering &amp; Product Substitution for Construction Teams
          </p>
        </div>
      </div>
    </header>
  )
}
