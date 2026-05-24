import { useState } from 'react'

export default function ChatInput({ value, onChange, onSubmit, placeholder, disabled }) {
  const [focused, setFocused] = useState(false)

  return (
    <form
      onSubmit={onSubmit}
      className="sticky bottom-0 z-10 shrink-0 border-t border-white/[0.06] bg-gradient-to-t from-charcoal-950 via-charcoal-950/98 to-charcoal-950/90 px-3 py-3 backdrop-blur-xl sm:px-5 sm:py-4"
    >
      <div
        className={`flex w-full items-center gap-2 rounded-2xl border bg-charcoal-900/70 p-1.5 pl-4 shadow-lg backdrop-blur-xl transition-all duration-300 sm:rounded-[1.35rem] sm:p-2 sm:pl-5 ${
          focused
            ? 'border-emerald-400/45 shadow-emerald-500/15 ring-2 ring-emerald-500/20'
            : 'border-white/[0.08] shadow-black/20'
        }`}
      >
        <input
          type="text"
          className="min-w-0 flex-1 bg-transparent py-2.5 text-sm text-cream-50 placeholder:text-cream-400/45 focus:outline-none sm:py-3 sm:text-base"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          disabled={disabled}
          aria-label="Message AYUR AI"
        />
        <button
          type="submit"
          disabled={disabled || !value.trim()}
          className="flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-2.5 text-sm font-semibold text-charcoal-950 shadow-lg shadow-emerald-500/25 transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40 sm:px-5 sm:py-3"
        >
          <span className="hidden sm:inline">Send</span>
          <svg
            className="h-4 w-4 sm:h-[1.125rem] sm:w-[1.125rem]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
          </svg>
        </button>
      </div>
    </form>
  )
}
