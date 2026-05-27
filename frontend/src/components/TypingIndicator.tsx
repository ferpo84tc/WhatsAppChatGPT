import { motion } from 'framer-motion'

export function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 4, scale: 0.95 }}
      transition={{ duration: 0.18 }}
      className="flex items-end gap-1 mb-1"
    >
      <div className="flex items-center gap-1 bg-wa-msg-in rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm">
        {[0, 1, 2].map(i => (
          <span
            key={i}
            className="block h-2 w-2 rounded-full bg-wa-text-muted"
            style={{
              animation: `typing-dot 1.2s infinite ease-in-out`,
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>
    </motion.div>
  )
}
