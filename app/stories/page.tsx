"use client"

import { useUserStore } from "@/store/useUserStore"
import { stories } from "@/data/stories"
import { BookOpen, Lock, Volume2 } from "lucide-react"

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

export default function StoriesPage() {
  const { currentWeek } = useUserStore()

  return (
    <main className="flex flex-col min-h-screen bg-slate-50 pb-24">
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-800">Histórias</h1>
          <p className="text-slate-500">Compreenda textos com o vocabulário que você já sabe.</p>
        </div>

        <div className="grid gap-6">
          {stories.map((story, i) => {
             const isUnlocked = currentWeek >= story.requiredPacks

             return (
                 <div key={story.id} className={`border rounded-[32px] p-6 relative overflow-hidden ${isUnlocked ? 'bg-white border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.06)]' : 'bg-white border-slate-100 shadow-sm opacity-60'}`}>
                    <div className="flex justify-between items-start mb-4">
                       <div className="bg-slate-100 text-slate-500 text-xs font-bold px-3 py-1 rounded-lg uppercase tracking-widest">
                          História {i + 1}
                       </div>
                       {!isUnlocked && <Lock className="w-5 h-5 text-slate-400" />}
                    </div>

                    <div className="w-full h-40 rounded-2xl overflow-hidden mb-6 relative bg-slate-100">
                       <img 
                         src={`https://image.pollinations.ai/prompt/${encodeURIComponent(story.germanTitle + ' ' + story.title + ' beautiful story illustration scene')}?width=600&height=300&nologo=true&seed=${story.id}`} 
                         className="w-full h-full object-cover" 
                         alt={story.title} 
                         loading="lazy"
                         onError={(e) => { e.currentTarget.src = `https://picsum.photos/seed/${story.id}/600/300`; e.currentTarget.onerror = null; }}
                       />
                       {isUnlocked && (
                         <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent flex items-end p-4">
                            <button onClick={(e) => { e.stopPropagation(); playAudio(story.germanText); }} className="w-10 h-10 bg-pink-500 text-white rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors shadow-lg flex-shrink-0 ml-auto">
                              <Volume2 className="w-5 h-5 shrink-0" />
                            </button>
                         </div>
                       )}
                    </div>

                    <h2 className="text-2xl font-bold text-slate-800 mb-1">{story.germanTitle}</h2>
                    <div className="flex items-center justify-between mb-6">
                      <p className="text-pink-500 text-sm font-medium">{story.title}</p>
                    </div>
                    
                    {isUnlocked ? (
                        <div className="space-y-6">
                            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                                <p className="text-slate-700 whitespace-pre-wrap font-medium leading-relaxed">{story.germanText}</p>
                            </div>
                            <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4">
                                <p className="text-emerald-700 text-sm italic whitespace-pre-wrap">{story.ptText}</p>
                            </div>
                        </div>
                    ) : (
                        <p className="text-slate-400 text-sm mt-4">Alcance a Semana {story.requiredPacks} para desbloquear esta história e ler na íntegra usando o vocabulário das lições.</p>
                    )}
                 </div>
             )
          })}
        </div>
      </div>
    </main>
  )
}
