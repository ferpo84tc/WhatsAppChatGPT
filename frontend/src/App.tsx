import { TooltipProvider } from '@/components/ui/tooltip'
import { ChatPage } from '@/pages/Chat'

export default function App() {
  return (
    <TooltipProvider delayDuration={400}>
      <ChatPage />
    </TooltipProvider>
  )
}
