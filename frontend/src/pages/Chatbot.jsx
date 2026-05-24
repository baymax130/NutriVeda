import { ChatWindow } from '@/components/chatbot'
import AyurAiFloatingCompanion from '@/components/chatbot/AyurAiFloatingCompanion'

export default function Chatbot() {
  return (
    <div className="relative">
      <ChatWindow />
      {/* Mascot only on AYUR AI tab — does not block chat UI */}
      <div
        className="pointer-events-none fixed bottom-20 right-4 z-20 sm:bottom-24 sm:right-6 lg:right-8"
        aria-hidden
      >
        <AyurAiFloatingCompanion decorative />
      </div>
    </div>
  )
}
