import { Icon } from './icons'
import { chatQuickQuestions } from '../data/profile'

export default function ChatWidget() {
  return (
    <aside className="fixed bottom-8 right-8 z-50 flex-col overflow-hidden bg-primary-container/80 backdrop-blur-xl border border-white/10 rounded-xl w-80 h-96 shadow-lg shadow-secondary/10 hidden md:flex">
      <div className="p-4 border-b border-white/10 flex items-center gap-3 bg-surface-container/50">
        <div className="relative">
          <Icon name="smart_toy" className="text-secondary text-3xl" />
          <span className="absolute bottom-0 right-0 w-3 h-3 bg-secondary rounded-full border-2 border-primary-container" />
        </div>
        <div>
          <h4 className="font-code text-label-code text-on-background">
            Assistant IA
          </h4>
          <p className="text-xs text-on-surface-variant">En ligne</p>
        </div>
      </div>

      <div className="flex-1 p-4 overflow-y-auto font-body text-sm text-on-surface-variant flex flex-col gap-3">
        <div className="bg-surface-container p-3 rounded-lg rounded-tl-none self-start max-w-[85%] border border-white/5">
          Bonjour ! Avez-vous des questions sur mon profil ou mes projets ?
        </div>
        <div className="mt-auto space-y-2">
          {chatQuickQuestions.map((question) => (
            <button
              key={question}
              className="w-full text-left bg-surface-container-low hover:bg-surface-variant p-2 rounded text-xs border border-white/5 transition-colors"
            >
              {question}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3 border-t border-white/10">
        <button className="w-full bg-secondary-container/30 hover:bg-secondary-container/50 text-secondary py-2 rounded-lg font-code text-xs transition-colors border border-secondary/20 flex items-center justify-center gap-2">
          <Icon name="chat" className="text-sm" filled={false} /> Poser une
          question
        </button>
      </div>
    </aside>
  )
}