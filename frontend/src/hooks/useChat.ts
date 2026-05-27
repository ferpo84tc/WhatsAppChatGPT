import { useState, useCallback } from 'react'
import type { Message, ChatState } from '@/types'
import { generateId } from '@/lib/utils'

const WELCOME: Message = {
  id: 'welcome',
  role: 'bot',
  content:
    'Olá! Sou o assistente virtual da **SOCD**. Posso te ajudar a encontrar produtos ou responder suas dúvidas. Como posso ajudar?',
  timestamp: new Date(),
  status: 'sent',
}

export function useChat() {
  const [state, setState] = useState<ChatState>({
    messages: [WELCOME],
    isTyping: false,
    error: null,
  })

  const sendMessage = useCallback(async (text: string) => {
    const userMsg: Message = {
      id: generateId(),
      role: 'user',
      content: text,
      timestamp: new Date(),
      status: 'sending',
    }

    setState(prev => ({
      ...prev,
      messages: [...prev.messages, userMsg],
      isTyping: true,
      error: null,
    }))

    try {
      const res = await fetch('/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      })

      if (!res.ok) throw new Error(`HTTP ${res.status}`)

      const data: { response: string } = await res.json()

      const botMsg: Message = {
        id: generateId(),
        role: 'bot',
        content: data.response,
        timestamp: new Date(),
        status: 'sent',
      }

      setState(prev => ({
        ...prev,
        messages: [
          ...prev.messages.map(m =>
            m.id === userMsg.id ? { ...m, status: 'sent' as const } : m
          ),
          botMsg,
        ],
        isTyping: false,
      }))
    } catch {
      const errorMsg: Message = {
        id: generateId(),
        role: 'bot',
        content: 'Desculpe, ocorreu um erro ao processar sua mensagem. Tente novamente!',
        timestamp: new Date(),
        status: 'error',
      }

      setState(prev => ({
        ...prev,
        messages: [
          ...prev.messages.map(m =>
            m.id === userMsg.id ? { ...m, status: 'error' as const } : m
          ),
          errorMsg,
        ],
        isTyping: false,
        error: 'Falha na conexão com o servidor.',
      }))
    }
  }, [])

  const clearChat = useCallback(() => {
    setState({ messages: [WELCOME], isTyping: false, error: null })
  }, [])

  return { ...state, sendMessage, clearChat }
}
