import { motion } from 'framer-motion'
import { Lock } from 'lucide-react'

export function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="hidden md:flex flex-col flex-1 items-center justify-center bg-wa-chat-bg gap-4 select-none"
    >
      <div className="flex flex-col items-center gap-4 max-w-sm text-center">
        <div className="w-36 h-36 rounded-full bg-wa-green/10 flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-20 h-20 text-wa-teal" fill="currentColor">
            <path d="M50 5C25.15 5 5 25.15 5 50c0 8.07 2.16 15.63 5.95 22.13L5 95l23.35-6.12A44.8 44.8 0 0050 95c24.85 0 45-20.15 45-45S74.85 5 50 5zm0 82.5c-7.5 0-14.55-2.14-20.55-5.84l-1.47-.88-15.27 4.02 4.08-14.9-.96-1.53A37.34 37.34 0 0112.5 50C12.5 29.31 29.31 12.5 50 12.5S87.5 29.31 87.5 50 70.69 87.5 50 87.5zM70.3 59.5c-1.12-.56-6.63-3.27-7.66-3.64-1.02-.38-1.77-.56-2.51.56-.75 1.12-2.9 3.64-3.56 4.4-.66.75-1.31.84-2.43.28-1.12-.56-4.73-1.74-9.01-5.56-3.33-2.97-5.57-6.64-6.23-7.76-.66-1.12-.07-1.73.5-2.29.51-.5 1.12-1.3 1.68-1.96.56-.65.75-1.12 1.12-1.87.38-.75.19-1.4-.09-1.96-.28-.56-2.51-6.04-3.44-8.27-.91-2.17-1.83-1.88-2.51-1.91-.65-.03-1.4-.03-2.14-.03-.75 0-1.96.28-2.99 1.4-1.02 1.12-3.9 3.82-3.9 9.3 0 5.48 3.99 10.78 4.55 11.53.56.75 7.85 11.98 19.02 16.8 2.66 1.14 4.73 1.83 6.34 2.34 2.66.85 5.08.73 7 .44 2.13-.32 6.56-2.69 7.49-5.28.93-2.6.93-4.82.65-5.28-.28-.47-1.02-.75-2.14-1.31z"/>
          </svg>
        </div>

        <div>
          <h2 className="text-2xl font-light text-wa-text-primary mb-2">SOCD Chat</h2>
          <p className="text-sm text-wa-text-secondary leading-relaxed">
            Assistente inteligente integrado com ChatGPT para ajudá-lo a encontrar produtos e responder suas perguntas.
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-wa-text-muted text-xs mt-2">
          <Lock className="w-3 h-3" />
          <span>Suas mensagens são processadas com segurança</span>
        </div>
      </div>
    </motion.div>
  )
}
