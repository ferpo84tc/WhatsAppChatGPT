import { MessageSquare, Settings, Users, RotateCcw } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { formatTime } from '@/lib/utils'
import type { Message } from '@/types'

interface SidebarProps {
  messages: Message[]
  onClear: () => void
}

export function Sidebar({ messages, onClear }: SidebarProps) {
  const lastMsg = messages[messages.length - 1]

  return (
    <aside className="w-[360px] shrink-0 flex flex-col bg-white border-r border-wa-separator">
      {/* Sidebar header */}
      <div className="flex items-center justify-between px-4 py-3 bg-wa-panel-bg">
        <Avatar className="h-10 w-10">
          <AvatarFallback className="bg-wa-teal text-white font-semibold text-sm">SC</AvatarFallback>
        </Avatar>

        <div className="flex items-center gap-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={onClear}
                className="p-2 text-wa-icon hover:text-wa-teal rounded-full hover:bg-black/5 transition-colors"
                aria-label="Nova conversa"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </TooltipTrigger>
            <TooltipContent>Nova conversa</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <button className="p-2 text-wa-icon hover:text-wa-teal rounded-full hover:bg-black/5 transition-colors" aria-label="Status">
                <Users className="w-5 h-5" />
              </button>
            </TooltipTrigger>
            <TooltipContent>Comunidades</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <button className="p-2 text-wa-icon hover:text-wa-teal rounded-full hover:bg-black/5 transition-colors" aria-label="Nova conversa">
                <MessageSquare className="w-5 h-5" />
              </button>
            </TooltipTrigger>
            <TooltipContent>Nova conversa</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <button className="p-2 text-wa-icon hover:text-wa-teal rounded-full hover:bg-black/5 transition-colors" aria-label="Configurações">
                <Settings className="w-5 h-5" />
              </button>
            </TooltipTrigger>
            <TooltipContent>Configurações</TooltipContent>
          </Tooltip>
        </div>
      </div>

      {/* Search bar */}
      <div className="px-3 py-2 bg-white">
        <div className="flex items-center gap-2 bg-wa-panel-bg rounded-full px-4 py-1.5">
          <svg className="w-4 h-4 text-wa-text-muted shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="search"
            placeholder="Pesquisar ou começar uma nova conversa"
            className="flex-1 bg-transparent text-sm text-wa-text-primary placeholder:text-wa-text-muted outline-none"
          />
        </div>
      </div>

      {/* Conversation item */}
      <div className="flex-1 overflow-y-auto">
        <button className="w-full flex items-center gap-3 px-4 py-3 bg-wa-chat-bg border-l-2 border-wa-teal hover:bg-wa-chat-bg/80 transition-colors text-left">
          <Avatar className="h-12 w-12 shrink-0">
            <AvatarFallback className="bg-wa-teal text-white font-semibold">SC</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <span className="font-medium text-wa-text-primary text-[0.9375rem]">SOCD Chat</span>
              <span className="text-xs text-wa-green">
                {lastMsg ? formatTime(lastMsg.timestamp) : ''}
              </span>
            </div>
            <p className="text-sm text-wa-text-secondary truncate mt-0.5">
              {lastMsg?.content.slice(0, 50) ?? 'Iniciar conversa'}
              {(lastMsg?.content.length ?? 0) > 50 ? '…' : ''}
            </p>
          </div>
        </button>
      </div>
    </aside>
  )
}
