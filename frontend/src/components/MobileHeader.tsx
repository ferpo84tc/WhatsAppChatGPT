import { ArrowLeft, MoreVertical, Search, Phone, Video } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

interface MobileHeaderProps {
  isTyping: boolean
  onBack?: () => void
}

export function MobileHeader({ isTyping, onBack }: MobileHeaderProps) {
  return (
    <div className="flex items-center gap-2 px-2 py-2 bg-wa-teal text-white md:hidden">
      {onBack && (
        <button onClick={onBack} className="p-1" aria-label="Voltar">
          <ArrowLeft className="w-5 h-5" />
        </button>
      )}

      <Avatar className="h-9 w-9 shrink-0">
        <AvatarFallback className="bg-wa-teal-lt text-white text-sm font-semibold">SC</AvatarFallback>
      </Avatar>

      <div className="flex-1 min-w-0">
        <p className="font-medium text-[0.9375rem] leading-tight">SOCD Chat</p>
        <p className="text-xs text-white/80 leading-tight">
          {isTyping ? 'digitando...' : 'online'}
        </p>
      </div>

      <div className="flex items-center gap-0.5">
        <button className="p-2 rounded-full hover:bg-white/10 transition-colors" aria-label="Chamada de vídeo">
          <Video className="w-5 h-5" />
        </button>
        <button className="p-2 rounded-full hover:bg-white/10 transition-colors" aria-label="Chamada de voz">
          <Phone className="w-5 h-5" />
        </button>
        <button className="p-2 rounded-full hover:bg-white/10 transition-colors" aria-label="Pesquisar">
          <Search className="w-5 h-5" />
        </button>
        <button className="p-2 rounded-full hover:bg-white/10 transition-colors" aria-label="Menu">
          <MoreVertical className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
