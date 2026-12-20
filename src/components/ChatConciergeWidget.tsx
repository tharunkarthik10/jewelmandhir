import { AnimatePresence, motion } from 'framer-motion'
import { Send, X } from 'lucide-react'
import { type FormEvent, useEffect, useRef, useState } from 'react'

interface ChatMessage {
  id: string
  sender: 'assistant' | 'user'
  text: string
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome',
    sender: 'assistant',
    text: 'Welcome to Jewel Mandhir. How may we assist with your gold, diamond, or bridal selection today?',
  },
]

const QUICK_PROMPTS = [
  'Bridal gold sets',
  'Solitaire certification',
  'Book salon viewing',
] as const

function ConciergeCircleMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Solid Black Circle (Inverted) */}
      <circle cx="50" cy="50" r="50" fill="#0A0A0A" />
      {/* Crisp Pure White Asymmetric 4-Point Star Slicing Left-to-Right */}
      <path
        d="M 0 48.2 C 25 47.6, 36.5 41.5, 40.5 18 C 44.5 41.5, 57 47.2, 100 48.2 L 100 51.8 C 57 52.8, 44.5 58.5, 40.5 82 C 36.5 58.5, 25 52.4, 0 51.8 Z"
        fill="#FFFFFF"
      />
    </svg>
  )
}

export function ChatConciergeWidget() {
  const [pastHero, setPastHero] = useState(false)
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES)
  const chatboxRef = useRef<HTMLElement>(null)
  const messagesRef = useRef<HTMLDivElement>(null)

  // Show floating icon ONLY after scrolling past the hero section (#top)
  useEffect(() => {
    const checkPosition = () => {
      const heroEl = document.getElementById('top')
      if (!heroEl) return
      const rect = heroEl.getBoundingClientRect()
      const isPast = rect.bottom <= 140
      setPastHero(isPast)
      if (!isPast) {
        setOpen(false)
      }
    }

    checkPosition()
    window.addEventListener('scroll', checkPosition, { passive: true })
    window.addEventListener('resize', checkPosition, { passive: true })
    return () => {
      window.removeEventListener('scroll', checkPosition)
      window.removeEventListener('resize', checkPosition)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Trap wheel & touch scroll inside the chatbox so it never scrolls the page behind it
  useEffect(() => {
    if (!pastHero || !open) return
    const box = chatboxRef.current
    if (!box) return

    let touchStartY = 0

    const handleWheel = (e: WheelEvent) => {
      const list = messagesRef.current
      if (!list || !list.contains(e.target as Node)) {
        e.preventDefault()
        return
      }

      const maxScroll = list.scrollHeight - list.clientHeight
      if (maxScroll <= 0) {
        e.preventDefault()
        return
      }

      const atTop = list.scrollTop <= 0 && e.deltaY < 0
      const atBottom = list.scrollTop >= maxScroll - 1 && e.deltaY > 0
      if (atTop || atBottom) {
        e.preventDefault()
      }
    }

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0]?.clientY ?? 0
    }

    const handleTouchMove = (e: TouchEvent) => {
      const list = messagesRef.current
      if (!list || !list.contains(e.target as Node)) {
        e.preventDefault()
        return
      }

      const maxScroll = list.scrollHeight - list.clientHeight
      if (maxScroll <= 0) {
        e.preventDefault()
        return
      }

      const currentY = e.touches[0]?.clientY ?? touchStartY
      const deltaY = touchStartY - currentY
      const atTop = list.scrollTop <= 0 && deltaY < 0
      const atBottom = list.scrollTop >= maxScroll - 1 && deltaY > 0
      if (atTop || atBottom) {
        e.preventDefault()
      }
    }

    box.addEventListener('wheel', handleWheel, { passive: false })
    box.addEventListener('touchstart', handleTouchStart, { passive: true })
    box.addEventListener('touchmove', handleTouchMove, { passive: false })
    return () => {
      box.removeEventListener('wheel', handleWheel)
      box.removeEventListener('touchstart', handleTouchStart)
      box.removeEventListener('touchmove', handleTouchMove)
    }
  }, [pastHero, open])

  useEffect(() => {
    if (!open) return
    const list = messagesRef.current
    if (!list) return
    list.scrollTo({ top: list.scrollHeight, behavior: 'smooth' })
  }, [messages, open])

  const sendMessage = (rawText: string) => {
    const text = rawText.trim()
    if (!text) return
    const now = Date.now()
    setMessages((prev) => [
      ...prev,
      { id: `u-${now}`, sender: 'user', text },
      {
        id: `a-${now + 1}`,
        sender: 'assistant',
        text: 'Thank you for your note. AI concierge responses will be connected soon — in the meantime, reach our Jubilee Hills salon directly at 1800 212 4554.',
      },
    ])
    setInput('')
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    sendMessage(input)
  }

  return (
    <div className="fixed right-5 bottom-5 z-40 flex flex-col items-end sm:right-7 sm:bottom-7">
      {/* Chatbox Panel */}
      <AnimatePresence>
        {pastHero && open && (
          <motion.section
            ref={chatboxRef}
            key="concierge-chatbox"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Jewel Mandhir Concierge Chat"
            className="mb-3.5 flex h-[500px] max-h-[76vh] w-[calc(100vw-2.5rem)] max-w-[375px] flex-col overflow-hidden overscroll-contain rounded-2xl bg-[#26160F] shadow-[0_24px_60px_rgba(18,12,8,0.18)] sm:h-[540px]"
          >
            {/* Dark Chocolate Header */}
            <div className="flex items-center justify-between bg-[#26160F] px-5 py-4 text-white">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full ring-1 ring-white/25">
                  <ConciergeCircleMark className="h-8 w-8" />
                </span>
                <div>
                  <p className="font-display text-base leading-none tracking-[0.06em] text-white">
                    Jewel Mandhir Concierge
                  </p>
                  <p className="mt-1 text-[10px] tracking-[0.14em] text-white/65 uppercase">
                    Demo Preview · AI Coming Soon
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chatbox"
                className="rounded-full p-1 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4.5 w-4.5 stroke-[1.6]" />
              </button>
            </div>

            {/* Messages Thread */}
            <div
              ref={messagesRef}
              className="flex-1 space-y-3 overflow-y-auto overscroll-contain bg-[#FAF8F5] px-4 py-5"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={
                    msg.sender === 'user' ? 'flex justify-end' : 'flex justify-start'
                  }
                >
                  <div
                    className={
                      msg.sender === 'user'
                        ? 'max-w-[82%] rounded-2xl rounded-br-sm bg-[#26160F] px-3.5 py-2.5 text-xs leading-relaxed text-white'
                        : 'max-w-[86%] rounded-2xl rounded-bl-sm border border-[#EAE4DC] bg-white px-3.5 py-2.5 text-xs leading-relaxed text-[#1A1A1A]'
                    }
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Suggestion Chips */}
            <div className="flex flex-wrap gap-1.5 border-t border-[#EFEAE3] bg-white px-4 pt-2.5 pb-1">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="rounded-full border border-[#E4DDD4] bg-[#FAF8F5] px-2.5 py-1 text-[10px] font-medium text-[#3A322C] transition-colors hover:border-[#26160F] hover:text-[#0A0A0A]"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Message Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 bg-white px-4 py-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about gold, diamonds, gifting..."
                aria-label="Type your message"
                className="w-full rounded-full border border-[#E4DDD4] bg-[#FAF8F5] px-4 py-2 text-xs text-[#0A0A0A] placeholder-[#8A8279] focus:border-[#26160F] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-full bg-[#26160F] text-white transition-opacity hover:opacity-85"
              >
                <Send className="h-3.5 w-3.5 stroke-[1.7]" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Circular Chatbot Trigger (Visible Only After Hero Section) */}
      <AnimatePresence>
        {pastHero && (
          <motion.button
            key="concierge-fab"
            type="button"
            initial={{ opacity: 0, scale: 0.72, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.72, y: 12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? 'Close Jewel Mandhir Concierge' : 'Open Jewel Mandhir Concierge'}
            aria-expanded={open}
            className="flex h-13 w-13 items-center justify-center overflow-hidden rounded-full bg-[#0A0A0A]"
          >
            <ConciergeCircleMark className="h-full w-full" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
