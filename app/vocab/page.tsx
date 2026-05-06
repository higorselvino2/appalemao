"use client"

import { useUserStore } from "@/store/useUserStore"
import { weeklyVocab } from "@/data/vocabulary"
import { CheckCircle2, HelpCircle, AlertTriangle, Volume2 } from "lucide-react"

const playAudio = (text: string) => {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'de-DE'
    utterance.rate = 0.85;
    (window as any)._currentUtterance = utterance; // Prevent GC
    window.speechSynthesis.speak(utterance)
  }
}

export default function VocabPage() {
  const { currentWeek, vocabStats } = useUserStore()

  const availableWords = weeklyVocab.filter(w => w.pack <= currentWeek)

  return (
    <main className="flex flex-col min-h-screen bg-slate-50 pb-24">
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-800">Meu Dicionário</h1>
          <p className="text-slate-500">Acompanhe seu vocabulário {currentWeek * 10} palavras na sua mente.</p>
        </div>

        <div className="space-y-4">
          {availableWords.map(word => {
             const stat = vocabStats[word.id]
             const statusStr = stat?.status || 'learning'

             return (
               <div key={word.id} className="bg-white border border-slate-100 rounded-[24px] p-5 flex items-center justify-between shadow-[0_8px_30px_rgb(0,0,0,0.04)] gap-4">
                 <div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0 relative border border-slate-100 bg-slate-100">
                    <img 
                      src={`https://image.pollinations.ai/prompt/${encodeURIComponent(word.word + ' ' + word.translation + ' single simple realistic clear illustration')}?width=200&height=200&nologo=true&seed=${word.id}`} 
                      className="w-full h-full object-cover" 
                      alt={word.word} 
                      loading="lazy" 
                      onError={(e) => { e.currentTarget.src = `https://picsum.photos/seed/${word.id}/200/200`; e.currentTarget.onerror = null; }}
                    />
                 </div>
                 <div className="flex-1">
                   <div className="flex items-center gap-3">
                     <h3 className="text-lg font-bold text-slate-800">{word.word}</h3>
                     <button onClick={() => playAudio(word.word)} className="w-8 h-8 flex-shrink-0 bg-pink-50 text-pink-500 rounded-full flex items-center justify-center hover:bg-pink-100 transition-colors">
                       <Volume2 className="w-4 h-4 ml-0.5" />
                     </button>
                   </div>
                   <p className="text-slate-500 text-sm mt-1">{word.translation}</p>
                 </div>
                 <div className="flex flex-col items-end">
                    <div className="mb-2">
                      {statusStr === 'known' && <span className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 border border-emerald-100"><CheckCircle2 className="w-3 h-3"/> Sei</span>}
                      {statusStr === 'learning' && <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 border border-blue-100"><HelpCircle className="w-3 h-3"/> Dúvida</span>}
                      {statusStr === 'struggling' && <span className="bg-red-50 text-red-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 border border-red-100"><AlertTriangle className="w-3 h-3"/> Erro muito</span>}
                    </div>
                    {stat && <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Visto {stat.seenCount}x • {stat.errorCount} erros</span>}
                 </div>
               </div>
             )
          })}
          {availableWords.length === 0 && (
              <p className="text-slate-500 text-center py-8">Nenhuma palavra liberada ainda. Complete lições para avançar The Weeks!</p>
          )}
        </div>
      </div>
    </main>
  )
}
