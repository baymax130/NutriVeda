import AyurAiIcon from '@/components/brand/AyurAiIcon'

function renderContent(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-emerald-200/95">
          {part.slice(2, -2)}
        </strong>
      )
    }
    return <span key={i}>{part}</span>
  })
}

export default function ChatMessage({ role, content }) {
  const isUser = role === 'user'

  return (
    <div className={`flex gap-2.5 sm:gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 ring-1 ring-emerald-500/20 sm:h-9 sm:w-9">
          <AyurAiIcon className="h-4 w-4 sm:h-5 sm:w-5" />
        </span>
      )}
      <div
        className={`max-w-[min(100%,36rem)] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-sm sm:max-w-[82%] sm:px-4 sm:py-3 ${
          isUser
            ? 'bg-gradient-to-br from-emerald-400/95 to-teal-500 text-charcoal-950 shadow-md shadow-emerald-500/20'
            : 'border border-white/[0.06] bg-gradient-to-br from-charcoal-800/95 to-charcoal-900/90 text-cream-100 shadow-md shadow-black/15 backdrop-blur-sm'
        }`}
      >
        <div className="whitespace-pre-wrap">{isUser ? content : renderContent(content)}</div>
      </div>
    </div>
  )
}
