import { motion } from 'framer-motion'
import { CheckCheck, AlertCircle } from 'lucide-react'
import { cn, formatTime } from '@/lib/utils'
import type { Message } from '@/types'

interface MessageBubbleProps {
  message: Message
}

function renderContent(text: string) {
  const parts = text.split(/(\*\*.*?\*\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>
    }
    // render URLs as links
    const urlRegex = /(https?:\/\/[^\s]+)/g
    const subParts = part.split(urlRegex)
    return subParts.map((sub, j) =>
      urlRegex.test(sub) ? (
        <a
          key={`${i}-${j}`}
          href={sub}
          target="_blank"
          rel="noopener noreferrer"
          className="underline text-wa-teal-lt hover:text-wa-teal break-all"
        >
          {sub}
        </a>
      ) : (
        <span key={`${i}-${j}`}>{sub}</span>
      )
    )
  })
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user'

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={cn('flex mb-1', isUser ? 'justify-end' : 'justify-start')}
    >
      <div
        className={cn(
          'relative max-w-[75%] sm:max-w-[65%] px-3 py-2 text-[0.9375rem] leading-[1.4] shadow-sm',
          isUser
            ? 'bg-wa-msg-out text-wa-text-primary rounded-2xl rounded-tr-sm'
            : 'bg-wa-msg-in text-wa-text-primary rounded-2xl rounded-tl-sm'
        )}
      >
        {/* tail */}
        <span
          className={cn(
            'absolute top-0 w-2 h-2 overflow-hidden',
            isUser
              ? '-right-[6px] [clip-path:polygon(0_0,100%_0,0_100%)] bg-wa-msg-out'
              : '-left-[6px] [clip-path:polygon(100%_0,0_0,100%_100%)] bg-wa-msg-in'
          )}
          aria-hidden
        />

        <p className="break-words whitespace-pre-wrap">{renderContent(message.content)}</p>

        <div className={cn('flex items-center gap-0.5 mt-0.5 justify-end')}>
          <span className="text-[0.7rem] text-wa-text-muted select-none">
            {formatTime(message.timestamp)}
          </span>
          {isUser && (
            <span className="ml-0.5">
              {message.status === 'error' ? (
                <AlertCircle className="w-3.5 h-3.5 text-red-400" />
              ) : (
                <CheckCheck
                  className={cn(
                    'w-3.5 h-3.5',
                    message.status === 'sent' ? 'text-wa-tick' : 'text-wa-text-muted'
                  )}
                />
              )}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  )
}
