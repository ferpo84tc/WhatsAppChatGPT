import { useState, useRef, type KeyboardEvent } from 'react'
import { Send, Smile, Paperclip, Mic } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

interface ChatInputProps {
  onSend: (text: string) => void
  disabled?: boolean
}

export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [value, setValue] = useState('')
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const hasText = value.trim().length > 0

  const handleSend = () => {
    const text = value.trim()
    if (!text || disabled) return
    onSend(text)
    setValue('')
    inputRef.current?.focus()
  }

  const handleKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleInput = () => {
    const el = inputRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`
  }

  return (
    <div className="flex items-end gap-2 px-3 py-2 bg-wa-panel-bg border-t border-wa-separator">
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            className="p-2 text-wa-icon hover:text-wa-teal rounded-full hover:bg-black/5 transition-colors shrink-0"
            aria-label="Emoji"
          >
            <Smile className="w-5 h-5" />
          </button>
        </TooltipTrigger>
        <TooltipContent>Emoji</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <button
            className="p-2 text-wa-icon hover:text-wa-teal rounded-full hover:bg-black/5 transition-colors shrink-0"
            aria-label="Anexar arquivo"
          >
            <Paperclip className="w-5 h-5" />
          </button>
        </TooltipTrigger>
        <TooltipContent>Anexar</TooltipContent>
      </Tooltip>

      <div className="flex-1 relative">
        <textarea
          ref={inputRef}
          rows={1}
          value={value}
          onChange={e => setValue(e.target.value)}
          onInput={handleInput}
          onKeyDown={handleKey}
          disabled={disabled}
          placeholder="Digite uma mensagem"
          className={cn(
            'w-full resize-none rounded-3xl bg-white text-wa-text-primary text-[0.9375rem] leading-5',
            'px-4 py-2.5 outline-none placeholder:text-wa-text-muted',
            'max-h-[120px] overflow-y-auto scrollbar-thin',
            'disabled:opacity-50 disabled:cursor-not-allowed'
          )}
          style={{ height: '42px' }}
          aria-label="Campo de mensagem"
        />
      </div>

      <Tooltip>
        <TooltipTrigger asChild>
          <motion.button
            key={hasText ? 'send' : 'mic'}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.15 }}
            onClick={hasText ? handleSend : undefined}
            disabled={disabled}
            className={cn(
              'p-2.5 rounded-full transition-colors shrink-0',
              hasText
                ? 'bg-wa-teal text-white hover:bg-wa-teal-lt active:scale-95'
                : 'text-wa-icon hover:text-wa-teal hover:bg-black/5'
            )}
            aria-label={hasText ? 'Enviar mensagem' : 'Gravar áudio'}
          >
            <AnimatePresence mode="wait" initial={false}>
              {hasText ? (
                <motion.span
                  key="send"
                  initial={{ rotate: -30, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 30, opacity: 0 }}
                  transition={{ duration: 0.12 }}
                >
                  <Send className="w-5 h-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="mic"
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.7, opacity: 0 }}
                  transition={{ duration: 0.12 }}
                >
                  <Mic className="w-5 h-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </TooltipTrigger>
        <TooltipContent>{hasText ? 'Enviar' : 'Áudio'}</TooltipContent>
      </Tooltip>
    </div>
  )
}
