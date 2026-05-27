import { AnimatePresence } from 'framer-motion'
import { MessageBubble } from './MessageBubble'
import { TypingIndicator } from './TypingIndicator'
import { DateSeparator } from './DateSeparator'
import { useAutoScroll } from '@/hooks/useAutoScroll'
import type { Message } from '@/types'

interface ChatMessagesProps {
  messages: Message[]
  isTyping: boolean
}

export function ChatMessages({ messages, isTyping }: ChatMessagesProps) {
  const scrollRef = useAutoScroll<HTMLDivElement>([messages.length, isTyping])

  return (
    <div
      ref={scrollRef}
      className="flex-1 overflow-y-auto px-4 py-4 space-y-0.5 bg-wa-chat-bg bg-wa-pattern scrollbar-thin"
    >
      <DateSeparator label="Hoje" />

      <AnimatePresence initial={false}>
        {messages.map(msg => (
          <MessageBubble key={msg.id} message={msg} />
        ))}

        {isTyping && <TypingIndicator key="typing" />}
      </AnimatePresence>
    </div>
  )
}
