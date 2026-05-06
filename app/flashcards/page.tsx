"use client"

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { weeklyVocab, VocabWord } from '@/data/vocabulary'
import { useUserStore } from '@/store/useUserStore'
import { Button } from '@/components/ui/button'
import { X, Check, XCircle, Volume2, ArrowRight } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { cn } from '@/lib/utils'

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

export default function FlashcardsPage() {
  const router = useRouter()
  const { currentWeek, vocabStats, updateVocabStat, addXp } = useUserStore()

  const [queue, setQueue] = useState<VocabWord[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [resultSelected, setResultSelected] = useState<'know' | 'dont_know' | null>(null)

  const queueInitRef = useRef(false)

  useEffect(() => {
    if (queueInitRef.current) return;

    // Fill queue with words up to current week
    const available = weeklyVocab.filter(w => w.pack <= currentWeek)
    // We prioritize struggling (x3), learning (x1), known (0 or rare)
    // For simplicity, just add all struggling + learning to today's queue
    const toReview = available.filter(w => {
        const stat = vocabStats[w.id]
        if (!stat) return true // new word (learning)
        if (stat.status === 'known') return Math.random() > 0.8 // 20% chance to review known
        return true;
    }).sort(() => Math.random() - 0.5)

    if (toReview.length === 0 && available.length > 0) {
        // if all known, just review 5 random
        setQueue(available.sort(() => Math.random() - 0.5).slice(0, 5))
    } else {
        setQueue(toReview.slice(0, 15)) // max 15 per session
    }

    queueInitRef.current = true;
  }, [currentWeek, vocabStats])

  const currentWord = queue[currentIndex]

  // Autoplay
  useEffect(() => {
    if (currentWord && !isFlipped && !resultSelected) {
       const t = setTimeout(() => {
           playAudio(currentWord.word)
       }, 400)
       return () => clearTimeout(t)
    }
  }, [currentIndex, currentWord, isFlipped, resultSelected])

  if (queue.length === 0) {
      return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center text-slate-800 p-6">
            <h2 className="text-2xl font-bold mb-4">Preparando cards...</h2>
        </div>
      )
  }

  if (currentIndex >= queue.length) {
      return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 space-y-8">
            <div className="w-24 h-24 bg-emerald-50 border border-emerald-100 rounded-full flex items-center justify-center text-emerald-500 shadow-sm">
                <Check className="w-12 h-12" strokeWidth={3} />
            </div>
            <h2 className="text-3xl font-bold text-slate-800 text-center">Sessão Concluída!</h2>
            <p className="text-slate-500 text-center max-w-sm">Você revisou suas palavras de hoje. Continue assim para solidificar sua memória.</p>
            <Button size="lg" className="w-full bg-pink-500 hover:bg-pink-600 font-bold text-white h-12 rounded-2xl shadow-md" onClick={() => {
                addXp(15)
                router.push('/review')
            }}>
                Concluir (+15 XP)
            </Button>
        </div>
      )
  }

  const handleResult = (isCorrect: boolean) => {
      setResultSelected(isCorrect ? 'know' : 'dont_know')
      updateVocabStat(currentWord.id, isCorrect)
      if (isCorrect) addXp(5)

      if (!isCorrect) {
          setQueue(prev => [...prev, currentWord])
      }
  }

  const handleNext = () => {
      setIsFlipped(false)
      setResultSelected(null)
      setCurrentIndex(prev => prev + 1)
  }

  return (
    <div className="flex flex-col h-screen max-h-[100dvh] bg-slate-50 overflow-hidden relative pb-10">
      {/* Header */}
      <div className="px-4 py-6 flex items-center justify-between space-x-4">
        <button onClick={() => router.push('/review')} className="text-slate-400 hover:text-slate-600 transition-colors">
          <X className="w-7 h-7" />
        </button>
        <span className="font-bold text-slate-400 tracking-widest text-[10px] uppercase">Review {currentIndex + 1} / {queue.length}</span>
      </div>

       <div className="flex flex-col items-center justify-center flex-1 w-full px-6" style={{ perspective: 1000 }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentWord.id}-${currentIndex}`}
                className="relative w-full aspect-[3/4] max-h-[65vh] cursor-pointer"
                onClick={() => {
                  if (!isFlipped && !resultSelected) setIsFlipped(true)
                }}
                initial={{ opacity: 0, x: 50, rotateY: 0 }}
                animate={{ opacity: 1, x: 0, rotateY: isFlipped ? 180 : 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Front side (German) */}
                <div 
                  className="absolute inset-0 bg-white border border-slate-100 rounded-[32px] p-8 flex flex-col items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.06)]"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-4">Como se diz isso?</span>
                  
                  <div className="w-full flex-1 min-h-[140px] mb-6 rounded-2xl overflow-hidden relative shadow-sm border border-slate-100 bg-slate-100">
                    <img 
                      src={`https://image.pollinations.ai/prompt/${encodeURIComponent(currentWord.word + ' ' + currentWord.translation + ' simple realistic clear illustration')}?width=400&height=400&nologo=true&seed=${currentWord.id}`} 
                      alt={currentWord.word} 
                      className="w-full h-full object-cover"
                      loading="lazy"
                      onError={(e) => { e.currentTarget.src = `https://picsum.photos/seed/${currentWord.id}/400/400`; e.currentTarget.onerror = null; }}
                    />
                    <button 
                      onClick={(e) => { e.stopPropagation(); playAudio(currentWord.word); }} 
                      className="absolute bottom-3 right-3 w-12 h-12 bg-white/90 backdrop-blur text-pink-500 rounded-full flex items-center justify-center hover:bg-white transition-colors active:scale-95 shadow-lg border border-pink-100"
                    >
                      <Volume2 className="w-6 h-6 ml-0.5" />
                    </button>
                  </div>

                  <div className="text-4xl font-bold mb-4 text-slate-800 text-center">&quot;{currentWord.word}&quot;</div>
                  
                  <p className="text-slate-500 mt-auto text-sm max-w-xs text-center border border-slate-100 bg-slate-50 py-3 px-6 rounded-full font-bold">
                    Toque para virar
                  </p>
                </div>

                {/* Back side */}
                <div 
                  className={cn(
                      "absolute inset-0 border rounded-[32px] p-8 flex flex-col items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-colors duration-500",
                      resultSelected === 'know' ? "bg-emerald-50 border-emerald-500" : 
                      resultSelected === 'dont_know' ? "bg-red-50 border-red-500" : 
                      "bg-white border-slate-100"
                  )}
                  style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                >
                  <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-6 border border-slate-100 px-3 py-1 rounded-full shadow-sm">Tradução e Aplicação</span>
                  
                  <p className="text-3xl text-pink-500 font-bold text-center mb-6 leading-tight">{currentWord.translation}</p>
                  
                  <div className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-6 mt-4 relative">
                     <p className="text-slate-800 font-bold text-lg text-center mb-2 leading-relaxed">{currentWord.exampleSentence}</p>
                     <p className="text-slate-500 italic text-center text-sm">{currentWord.exampleTranslation}</p>
                     
                     <button onClick={(e) => { e.stopPropagation(); playAudio(currentWord.exampleSentence); }} className="absolute -top-5 -right-2 mt-4 w-10 h-10 bg-white shadow-md border border-slate-100 text-pink-500 rounded-full flex items-center justify-center hover:bg-slate-50 transition-colors">
                        <Volume2 className="w-5 h-5" />
                     </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
        </div>

        {/* Action Buttons */}
        <div className="px-6 pb-6 pt-4 h-24 flex items-center justify-center">
            {isFlipped && !resultSelected && (
                <div className="flex w-full gap-4">
                    <Button 
                       variant="destructive" 
                       className="flex-1 h-14 rounded-2xl text-lg font-bold bg-white text-red-500 border-2 border-red-100 hover:bg-red-50 shadow-sm"
                       onClick={() => handleResult(false)}
                    >
                       Errei
                    </Button>
                    <Button 
                       variant="success" 
                       className="flex-1 h-14 rounded-2xl text-lg font-bold bg-emerald-500 text-white hover:bg-emerald-600 shadow-md"
                       onClick={() => handleResult(true)}
                    >
                       Acertei
                    </Button>
                </div>
            )}
            {resultSelected && (
                <div className="flex w-full">
                    <Button 
                       variant="default" 
                       className="flex-1 h-14 rounded-2xl text-lg font-bold bg-pink-500 hover:bg-pink-600 text-white shadow-md animate-in fade-in"
                       onClick={handleNext}
                    >
                       Continuar
                    </Button>
                </div>
            )}
        </div>
    </div>
  )
}
