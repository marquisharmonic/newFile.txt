export default function ProgressBar({ step, total, label }) {
  const pct = Math.round((step / total) * 100)
  return (
    <div className="w-full px-6 pt-4 pb-2">
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs font-medium text-brand-black tracking-widest uppercase opacity-50">
          {label}
        </span>
        <span className="text-xs font-semibold text-brand-gold">
          {step}/{total}
        </span>
      </div>
      <div className="w-full h-1 bg-brand-black/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-brand-gold rounded-full transition-all duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
