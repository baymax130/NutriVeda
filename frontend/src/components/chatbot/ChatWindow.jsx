import { useState, useRef, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Spinner } from '@/components/ui'
import { useToast } from '@/context/ToastContext'
import { chatbotService } from '@/services/chatbotService'
import AyurAiIcon from '@/components/brand/AyurAiIcon'
import ChatMessage from './ChatMessage'
import ChatInput from './ChatInput'
import ChatTypingIndicator from './ChatTypingIndicator'
import QuickQuestions from './QuickQuestions'
import WellnessInsightsBar from './WellnessInsightsBar'

export default function ChatWindow({ variant = 'page', onClose }) {
  const toast = useToast()
  const isModal = variant === 'modal'
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(true)
  const [typing, setTyping] = useState(false)
  const [suggestions, setSuggestions] = useState([])
  const [insights, setInsights] = useState([])
  const scrollRef = useRef(null)
  const bottomRef = useRef(null)

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, typing])

  const loadInit = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await chatbotService.init()
      const initial = []
      if (data.greeting) {
        initial.push({ role: 'assistant', content: data.greeting, id: 'greeting' })
      }
      if (data.messages?.length) {
        data.messages.forEach((m) => initial.push(m))
      }
      setMessages(initial)
      setSuggestions(data.suggested_questions || [])
      setInsights(data.insights || [])
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not load chat')
      setMessages([
        {
          role: 'assistant',
          content:
            'Namaste 🌿 I am **AYUR AI**, your Ayurvedic wellness guide. Ask me about dosha, food, or digestion.',
          id: 'fallback',
        },
      ])
    } finally {
      setLoading(false)
    }
  }, [toast])

  useEffect(() => {
    loadInit()
  }, [loadInit])

  const sendText = async (text) => {
    const trimmed = text.trim()
    if (!trimmed || typing) return

    const userMsg = { role: 'user', content: trimmed, id: `u-${Date.now()}` }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setTyping(true)

    try {
      const { data } = await chatbotService.sendMessage(trimmed)
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: data.reply,
          id: `b-${data.message_id}`,
          intent: data.intent,
        },
      ])
      if (data.suggested_questions?.length) setSuggestions(data.suggested_questions)
      if (data.insights?.length) {
        setInsights((prev) => {
          const merged = [...data.insights, ...prev]
          return merged.slice(0, 3)
        })
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send message')
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            'I could not process that request. Please try again, or explore Meal Plan and Food Search for structured guidance.',
          id: 'error',
        },
      ])
    } finally {
      setTyping(false)
    }
  }

  const sendMessage = (e) => {
    e.preventDefault()
    sendText(input)
  }

  const shellClass = isModal
    ? 'flex h-full min-h-0 flex-col'
    : 'relative mx-auto flex h-[calc(100vh-8rem)] min-h-[640px] max-w-[min(100%,1120px)] flex-col'

  if (loading) {
    return (
      <div
        className={`flex items-center justify-center ${
          isModal ? 'h-full min-h-[320px] rounded-2xl glass-panel' : 'min-h-[50vh]'
        }`}
      >
        <Spinner size="lg" />
      </div>
    )
  }

  return (
    <div className={shellClass}>
      {!isModal && (
        <>
          <div className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl" />
          <div className="pointer-events-none absolute -right-16 bottom-20 h-48 w-48 rounded-full bg-teal-500/10 blur-3xl" />
        </>
      )}

      <motion.div
        className={`glass-panel relative flex min-h-0 flex-1 flex-col overflow-hidden border border-white/[0.08] shadow-2xl shadow-black/40 ${
          isModal ? 'h-full rounded-none sm:rounded-2xl' : ''
        }`}
        initial={{ opacity: 0, y: isModal ? 0 : 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex shrink-0 items-start justify-between gap-3 border-b border-white/5 bg-gradient-to-r from-emerald-500/15 via-charcoal-900/40 to-teal-500/15 px-4 py-3 sm:px-5 sm:py-3.5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500/25 to-teal-500/15 ring-1 ring-emerald-500/30 shadow-lg shadow-emerald-500/20 sm:h-11 sm:w-11">
              <AyurAiIcon className="h-6 w-6 sm:h-7 sm:w-7" />
            </span>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-emerald-400/90">
                Ayurvedic AI
              </p>
              <h2 className="font-display text-lg font-semibold tracking-tight text-cream-50 sm:text-xl">
                AYUR AI
              </h2>
            </div>
          </div>
          {isModal && onClose && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-cream-300 transition-colors hover:bg-white/10 hover:text-cream-50"
              aria-label="Close chat"
            >
              ✕
            </button>
          )}
        </div>

        <WellnessInsightsBar insights={insights} />

        <div
          ref={scrollRef}
          className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain scroll-smooth p-4 sm:space-y-5 sm:p-5"
        >
          {messages.map((msg) => (
            <ChatMessage
              key={msg.id || `${msg.role}-${msg.content.slice(0, 24)}`}
              role={msg.role}
              content={msg.content}
            />
          ))}
          {typing && <ChatTypingIndicator />}
          <div ref={bottomRef} className="h-1 shrink-0" />
        </div>

        <QuickQuestions questions={suggestions} onSelect={sendText} disabled={typing} />

        <ChatInput
          value={input}
          onChange={setInput}
          onSubmit={sendMessage}
          placeholder="Ask AYUR AI about food, digestion, dosha, meals…"
          disabled={typing}
        />
      </motion.div>

      {!isModal && (
        <p className="mt-2 text-center text-xs text-cream-500">
          Wellness guidance only — not medical diagnosis.
        </p>
      )}
    </div>
  )
}
