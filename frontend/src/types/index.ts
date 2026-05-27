export type MessageRole = 'user' | 'bot'

export interface Message {
  id: string
  role: MessageRole
  content: string
  timestamp: Date
  status?: 'sending' | 'sent' | 'error'
}

export interface ChatState {
  messages: Message[]
  isTyping: boolean
  error: string | null
}
