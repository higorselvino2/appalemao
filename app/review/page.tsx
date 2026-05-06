"use client"

import { useUserStore } from "@/store/useUserStore"
import { weeklyVocab } from "@/data/vocabulary"
import { Button } from "@/components/ui/button"
import { Repeat, Trophy, BrainCircuit, AlertTriangle } from "lucide-react"
import Link from "next/link"

export default function ReviewPage() {
  const { currentWeek, vocabStats } = useUserStore()

  // Get words up to current week
  const availableWords = weeklyVocab.filter(w => w.pack <= currentWeek)

  // Categorize based on stats
  const struggling = availableWords.filter(w => vocabStats[w.id]?.status === 'struggling')
  const learning = availableWords.filter(w => vocabStats[w.id]?.status === 'learning' || !vocabStats[w.id]) // default to learning
  const known = availableWords.filter(w => vocabStats[w.id]?.status === 'known')

  const totalToReview = struggling.length + learning.length

  return (
    <main className="flex flex-col min-h-screen bg-slate-50 pb-24">
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-800">Treino de Fixação</h1>
          <p className="text-slate-500">Suas 10 palavras semanais + revisões.</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white border border-slate-100 rounded-[32px] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.06)] flex flex-col items-center">
             <div className="text-3xl font-black text-amber-500">{struggling.length}</div>
             <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1 text-center">Erros<br/>Frequentes</div>
          </div>
          <div className="bg-white border border-slate-100 rounded-[32px] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.06)] flex flex-col items-center">
             <div className="text-3xl font-black text-emerald-500">{known.length}</div>
             <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1 text-center">Já<br/>Memorizado</div>
          </div>
        </div>

        {totalToReview === 0 && currentWeek === 0 ? (
          <div className="bg-white border border-slate-100 rounded-[32px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.06)] flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-20 h-20 bg-pink-50 rounded-full flex items-center justify-center">
              <Trophy className="w-10 h-10 text-pink-500" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mt-2">Nenhuma palavra!</h2>
            <p className="text-slate-500 max-w-xs">
              Aguarde sua primeira semana para liberar o vocabulário.
            </p>
            <Link href="/" className="w-full mt-4">
              <Button size="lg" className="w-full rounded-2xl bg-slate-900 hover:bg-slate-800 text-white">Ir para Início</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-pink-500 text-white rounded-[32px] p-8 flex flex-col justify-between overflow-hidden relative shadow-lg shadow-pink-500/30">
              <div className="flex justify-between items-center mb-4 relative z-10">
                <h3 className="font-bold text-xl flex items-center gap-2"><BrainCircuit /> Revisão Espaçada</h3>
              </div>
              <p className="text-pink-100 relative z-10 mb-8 font-medium">Revisão baseada nos seus flashcards. As palavras difíceis aparecem mais vezes.</p>
              
              <div className="bg-pink-900/30 rounded-2xl p-4 mb-8 relative z-10">
                 <p className="font-bold text-sm text-pink-100 flex items-center gap-2 mb-2"><Repeat className="w-4 h-4"/> Na fila de hoje:</p>
                 <div className="flex gap-2">
                    <span className="text-[10px] uppercase tracking-wider bg-white/20 text-white px-3 py-1 rounded-full font-bold">{struggling.length} Críticos</span>
                    <span className="text-[10px] uppercase tracking-wider bg-white/20 text-white px-3 py-1 rounded-full font-bold">{learning.length} Aprendendo</span>
                 </div>
              </div>

              <div className="relative z-10">
                <Link href="/flashcards">
                  <Button className="w-full bg-white text-pink-600 hover:bg-pink-50 border-none shadow-xl rounded-2xl h-14 text-lg font-bold">
                    Iniciar Flashcards
                  </Button>
                </Link>
              </div>
              
              {/* Background decors */}
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-white/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -top-10 -left-10 w-48 h-48 bg-white/10 rounded-full blur-3xl pointer-events-none" />
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
