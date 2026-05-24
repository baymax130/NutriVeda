export default function QuickQuestions({ questions = [], onSelect, disabled }) {
  if (!questions.length) return null

  return (
    <div className="shrink-0 border-t border-white/[0.05] bg-charcoal-950/40 px-3 py-2 sm:px-4">
      <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-emerald-400/70">
        Ask about
      </p>
      <div className="flex max-h-[4.5rem] flex-wrap gap-1.5 overflow-y-auto">
        {questions.map((q) => (
          <button
            key={q}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(q)}
            className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-left text-[11px] leading-snug text-cream-200/95 transition-all hover:border-emerald-400/35 hover:bg-emerald-500/15 disabled:opacity-50 sm:text-xs"
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  )
}
