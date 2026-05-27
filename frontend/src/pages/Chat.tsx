import { useChat } from '@/hooks/useChat'
import { Sidebar } from '@/components/Sidebar'
import { ChatHeader } from '@/components/ChatHeader'
import { MobileHeader } from '@/components/MobileHeader'
import { ChatMessages } from '@/components/ChatMessages'
import { ChatInput } from '@/components/ChatInput'

export function ChatPage() {
  const { messages, isTyping, sendMessage, clearChat } = useChat()

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-wa-teal">
      {/* Sidebar — hidden on mobile */}
      <div className="hidden md:flex">
        <Sidebar messages={messages} onClear={clearChat} />
      </div>

      {/* Main chat area */}
      <main className="flex flex-col flex-1 min-w-0 bg-white">
        {/* Desktop header */}
        <div className="hidden md:block">
          <ChatHeader isTyping={isTyping} />
        </div>

        {/* Mobile header */}
        <MobileHeader isTyping={isTyping} />

        <ChatMessages messages={messages} isTyping={isTyping} />

        <ChatInput onSend={sendMessage} disabled={isTyping} />
      </main>
    </div>
  )
}
