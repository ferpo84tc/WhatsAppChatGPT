import { MoreVertical, Search, Phone, Video } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

interface ChatHeaderProps {
  isTyping: boolean
}

export function ChatHeader({ isTyping }: ChatHeaderProps) {
  return (
    <div className="flex items-center gap-3 px-4 py-2.5 bg-wa-panel-bg border-b border-wa-separator">
      <Avatar className="h-10 w-10 shrink-0">
        <AvatarFallback className="bg-wa-teal text-white text-sm font-semibold">SC</AvatarFallback>
      </Avatar>

      <div className="flex-1 min-w-0">
        <p className="font-medium text-wa-text-primary text-[0.9375rem] leading-tight">SOCD Chat</p>
        <p className="text-xs text-wa-green leading-tight truncate">
          {isTyping ? 'digitando...' : 'online'}
        </p>
      </div>

      <div className="flex items-center gap-1">
        <Tooltip>
          <TooltipTrigger asChild>
            <button className="p-2 text-wa-icon hover:text-wa-teal rounded-full hover:bg-black/5 transition-colors" aria-label="Chamada de vídeo">
              <Video className="w-5 h-5" />
            </button>
          </TooltipTrigger>
          <TooltipContent>Chamada de vídeo</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <button className="p-2 text-wa-icon hover:text-wa-teal rounded-full hover:bg-black/5 transition-colors" aria-label="Chamada de voz">
              <Phone className="w-5 h-5" />
            </button>
          </TooltipTrigger>
          <TooltipContent>Chamada de voz</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <button className="p-2 text-wa-icon hover:text-wa-teal rounded-full hover:bg-black/5 transition-colors" aria-label="Pesquisar">
              <Search className="w-5 h-5" />
            </button>
          </TooltipTrigger>
          <TooltipContent>Pesquisar</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <button className="p-2 text-wa-icon hover:text-wa-teal rounded-full hover:bg-black/5 transition-colors" aria-label="Menu">
              <MoreVertical className="w-5 h-5" />
            </button>
          </TooltipTrigger>
          <TooltipContent>Menu</TooltipContent>
        </Tooltip>
      </div>
    </div>
  )
}
