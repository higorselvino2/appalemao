"use client"

import { useState, use, useMemo, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { courseModules, Exercise } from '@/data/modules'
import { useUserStore } from '@/store/useUserStore'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { X, Check, XCircle, Volume2 } from 'lucide-react'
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

const getTextToSpeak = (exercise: Exercise) => {
  switch (exercise.type) {
    case 'text_info': return exercise.content || exercise.prompt;
    case 'flashcard': return exercise.prompt;
    case 'translation_de_pt': return exercise.prompt;
    case 'translation_pt_de': return exercise.correctAnswer;
    case 'fill_blank': return exercise.prompt.replace('_____', exercise.correctAnswer);
    case 'multiple_choice': return exercise.correctAnswer;
    default: return '';
  }
}

export default function LessonPage({ params }: { params: Promise<{ lessonId: string }> }) {
  const router = useRouter()
  const { lessonId } = use(params)
  const { completeLesson, addXp, markWordForReview } = useUserStore()

  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [isChecked, setIsChecked] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [isFlipped, setIsFlipped] = useState(false)

  const lesson = useMemo(() => {
    let found = null
    for (const mod of courseModules) {
      for (const les of mod.lessons) {
        if (les.id === lessonId) {
          found = les
          break
        }
      }
      if (found) break
    }
    return found
  }, [lessonId])

  const exercise: Exercise | undefined = lesson?.exercises[currentIndex]

  // Auto-play when exercise changes or when checking
  useEffect(() => {
    if (!exercise) return;
    if (!isChecked && (exercise.type === 'flashcard' || exercise.type === 'translation_de_pt' || exercise.type === 'text_info')) {
      const t = setTimeout(() => {
          const txt = getTextToSpeak(exercise)
          if (txt) playAudio(txt)
      }, 500) // slight delay to allow UI to mount before speaking
      return () => clearTimeout(t)
    } else if (isChecked) {
      const txt = getTextToSpeak(exercise)
      if (txt) playAudio(txt)
    }
  }, [currentIndex, isChecked, isCorrect, exercise])

  if (!lesson || !exercise) return <div className="p-8 text-center text-slate-500">Carregando lição...</div>

  const progress = ((currentIndex) / lesson.exercises.length) * 100

  const handleCheck = () => {
    if (!selectedAnswer && exercise.type !== 'flashcard' && exercise.type !== 'text_info') return

    const correct = (exercise.type === 'flashcard' || exercise.type === 'text_info') ? true : selectedAnswer === exercise.correctAnswer
    setIsCorrect(correct)
    setIsChecked(true)

    if (!correct) {
      markWordForReview(exercise.id)
    }
  }

  const handleContinue = () => {
    setIsChecked(false)
    setSelectedAnswer(null)
    setIsFlipped(false)

    if (currentIndex + 1 < lesson.exercises.length) {
      setCurrentIndex(prev => prev + 1)
    } else {
      // Finish lesson
      completeLesson(lesson.id)
      addXp(lesson.xpReward)
      router.push('/')
    }
  }

  const renderExerciseContent = () => {
    switch (exercise.type) {
      case 'text_info':
        return (
          <div className="flex flex-col items-center justify-center flex-1 w-full space-y-8 mt-12">
            <h2 className="text-xl font-bold text-slate-800 text-center w-full">{exercise.prompt}</h2>
            <div className="w-full bg-white border border-slate-100 rounded-[32px] p-8 flex flex-col items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.06)] relative overflow-hidden">
              <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-6 relative z-10">Ouvir e Ler</span>
              
              <button onClick={() => playAudio(exercise.content || exercise.prompt)} className="w-16 h-16 bg-pink-500 text-white rounded-full flex items-center justify-center mb-8 hover:bg-pink-600 transition-colors active:scale-95 shadow-md relative z-10">
                <Volume2 className="w-8 h-8 ml-1" />
              </button>
              
              <div className="text-2xl font-medium mb-6 text-slate-800 text-center whitespace-pre-wrap leading-relaxed relative z-10">{exercise.content}</div>
              
              {exercise.translation && (
                <div className="w-full mt-4 bg-slate-50 rounded-2xl p-6 relative z-10 backdrop-blur-sm border border-slate-100">
                  <p className="text-center text-slate-600 text-sm whitespace-pre-wrap font-medium">
                    {exercise.translation}
                  </p>
                </div>
              )}
              
              {/* Background decors */}
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-pink-100/50 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-100/50 rounded-full blur-3xl pointer-events-none" />
            </div>
          </div>
        )
      case 'flashcard':
        return (
          <div className="flex flex-col items-center justify-center flex-1 w-full space-y-8 mt-[10vh]" style={{ perspective: 1000 }}>
            <motion.div
              className="relative w-full aspect-[3/4] max-h-[60vh] cursor-pointer"
              onClick={() => {
                if (!isFlipped) setIsFlipped(true)
              }}
              initial={false}
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Front side (German) */}
              <div 
                className="absolute inset-0 bg-white border border-slate-100 rounded-[32px] p-8 flex flex-col items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.06)]"
                style={{ backfaceVisibility: "hidden" }}
              >
                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-4">Dicionário Rápido</span>
                
                <button 
                  onClick={(e) => { e.stopPropagation(); playAudio(exercise.prompt); }} 
                  className="w-16 h-16 bg-pink-50 text-pink-500 rounded-full flex items-center justify-center mb-8 hover:bg-pink-100 transition-colors active:scale-95 shadow-sm border border-pink-100"
                >
                  <Volume2 className="w-8 h-8 ml-1" />
                </button>

                <div className="text-4xl font-bold mb-4 text-slate-800 text-center">&quot;{exercise.prompt}&quot;</div>
                <p className="text-slate-400 mt-12 text-sm max-w-xs text-center border border-slate-100 bg-slate-50 py-2 px-4 rounded-full font-medium">
                  Toque para ver a tradução
                </p>
              </div>

              {/* Back side (Portuguese + Context) */}
              <div 
                className="absolute inset-0 bg-slate-800 border border-slate-700 rounded-[32px] p-8 flex flex-col items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.06)]"
                style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
              >
                <span className="text-emerald-400/80 text-[10px] font-bold uppercase tracking-widest mb-6">Tradução e Contexto</span>
                
                <p className="text-3xl text-emerald-400 font-bold text-center mb-6 leading-tight">{exercise.correctAnswer}</p>
                <div className="h-[1px] w-12 bg-slate-600 my-4"></div>
                
                {exercise.translation && (
                  <p className="mt-4 text-center text-slate-300 italic text-lg leading-relaxed">
                    &quot;{exercise.translation}&quot;
                  </p>
                )}
              </div>
            </motion.div>
          </div>
        )
      case 'multiple_choice':
      case 'translation_pt_de':
      case 'translation_de_pt':
        return (
          <div className="flex flex-col items-start justify-center flex-1 w-full space-y-6 mt-6">
            <div className="w-full">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                {exercise.type === 'multiple_choice' ? 'Múltipla Escolha' : 'Tradução'}
              </h4>
              <p className="text-2xl font-bold text-slate-800 leading-tight">
                {exercise.type === 'multiple_choice' ? exercise.prompt : 
                 exercise.type === 'translation_pt_de' ? 'Como se diz em alemão?' : 'O que isso significa?'}
              </p>
            </div>
            
            {exercise.type !== 'multiple_choice' && (
              <div className="bg-white border border-slate-100 rounded-[32px] p-6 w-full shadow-[0_8px_30px_rgb(0,0,0,0.06)] flex items-center justify-between">
                <span className="text-2xl font-bold text-pink-500">&quot;{exercise.prompt}&quot;</span>
                {exercise.type === 'translation_de_pt' && (
                  <button onClick={() => playAudio(exercise.prompt)} className="w-12 h-12 flex-shrink-0 bg-pink-50 text-pink-500 rounded-2xl flex items-center justify-center hover:bg-pink-100 transition-colors active:scale-95 border border-pink-100">
                    <Volume2 className="w-6 h-6" />
                  </button>
                )}
              </div>
            )}

            <div className="grid gap-3 w-full mt-4">
              {exercise.options?.map((opt) => (
                <button
                  key={opt}
                  onClick={() => !isChecked && setSelectedAnswer(opt)}
                  disabled={isChecked}
                  className={cn(
                    "w-full text-left p-4 rounded-2xl border-2 transition-all flex items-center justify-between shadow-sm",
                    selectedAnswer === opt && !isChecked 
                      ? "border-pink-500 bg-pink-50 text-pink-600" 
                      : "border-slate-100 bg-white text-slate-700 hover:border-slate-200",
                    isChecked && opt === exercise.correctAnswer && "border-emerald-500 bg-emerald-50 text-emerald-600",
                    isChecked && selectedAnswer === opt && selectedAnswer !== exercise.correctAnswer && "border-red-500 bg-red-50 text-red-600"
                  )}
                >
                  <span className="font-bold text-lg">{opt}</span>
                  {/* Radio indicator */}
                  <div className={cn(
                    "w-6 h-6 flex-shrink-0 rounded-full border-2 flex items-center justify-center transition-colors bg-white",
                    selectedAnswer === opt && !isChecked ? "border-pink-500 border-[6px]" : "border-slate-300",
                    isChecked && opt === exercise.correctAnswer ? "border-emerald-500 bg-emerald-500 border-none" : "",
                    isChecked && selectedAnswer === opt && selectedAnswer !== exercise.correctAnswer ? "border-red-500 bg-red-500 border-none" : ""
                  )}>
                    {isChecked && opt === exercise.correctAnswer && <Check className="w-4 h-4 text-white" strokeWidth={4} />}
                    {isChecked && selectedAnswer === opt && selectedAnswer !== exercise.correctAnswer && <X className="w-4 h-4 text-white" strokeWidth={4} />}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )
      case 'fill_blank':
        const parts = exercise.prompt.split('_____')
        return (
          <div className="flex flex-col items-start justify-center flex-1 w-full space-y-8 mt-6">
            <div>
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Completar</h4>
              <p className="text-2xl font-bold text-slate-800">Complete a frase</p>
            </div>
            
            <div className="w-full bg-white border border-slate-100 rounded-[32px] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.06)] flex items-end justify-center flex-wrap gap-2 text-2xl font-bold text-slate-800">
              <span>{parts[0]}</span>
              <div className={cn(
                "min-w-24 border-b-2 px-4 py-1 text-center transition-colors min-h-10",
                !selectedAnswer ? "border-slate-300" : "border-pink-500 text-pink-500",
                isChecked && isCorrect && "border-emerald-500 text-emerald-500",
                isChecked && !isCorrect && "border-red-500 text-red-500 line-through"
              )}>
                {selectedAnswer || " "}
              </div>
              <span>{parts[1]}</span>
            </div>

            <div className="grid grid-cols-2 gap-3 w-full mt-8">
              {exercise.options?.map((opt) => (
                <button
                  key={opt}
                  onClick={() => !isChecked && setSelectedAnswer(opt)}
                  disabled={isChecked}
                  className={cn(
                    "p-4 rounded-2xl border-2 font-bold text-lg transition-all shadow-sm flex items-center justify-center",
                    selectedAnswer === opt && !isChecked 
                      ? "border-pink-500 bg-pink-50 text-pink-600" 
                      : "border-slate-100 bg-white text-slate-700 hover:border-slate-200",
                    isChecked && opt === exercise.correctAnswer && selectedAnswer === opt && "border-emerald-500 bg-emerald-50 text-emerald-600 focus:outline-none"
                  )}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )
      default:
        return <div>Unsupported exercise type</div>
    }
  }

  return (
    <div className="flex flex-col h-screen max-h-[100dvh] bg-slate-50 overflow-hidden relative">
      {/* Header */}
      <div className="px-4 py-4 flex items-center space-x-4">
        <button onClick={() => router.push('/')} className="text-slate-400 hover:text-slate-600 transition-colors">
          <X className="w-7 h-7" />
        </button>
        <div className="flex-1 overflow-hidden h-3 bg-slate-200 rounded-full border border-slate-100">
           <div className="h-full bg-pink-500 transition-all duration-300" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto px-4 pb-48 no-scrollbar">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col h-full"
          >
            {renderExerciseContent()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer Area */}
      <div className="absolute bottom-0 left-0 right-0">
        <AnimatePresence>
          {isChecked && (
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className={cn(
                "w-full px-6 py-6 pb-safe border-t shadow-2xl relative z-20",
                isCorrect ? "bg-emerald-50 border-emerald-100" : "bg-red-50 border-red-100"
              )}
            >
              <div className="max-w-md mx-auto flex flex-col space-y-4">
                <div className="flex items-center space-x-3">
                  {isCorrect ? (
                    <>
                      <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shadow-sm border border-emerald-200">
                        <Check className="w-6 h-6" strokeWidth={3} />
                      </div>
                      <span className="text-xl font-bold text-emerald-600">Excelente!</span>
                    </>
                  ) : (
                    <>
                      <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-600 shadow-sm border border-red-200">
                        <XCircle className="w-6 h-6" strokeWidth={3} />
                      </div>
                      <span className="text-xl font-bold text-red-600">Resposta Correta: {exercise.correctAnswer}</span>
                    </>
                  )}
                </div>
                {exercise.explanation && (
                  <p className={cn("text-sm font-medium", isCorrect ? "text-emerald-700" : "text-red-700")}>
                    {exercise.explanation}
                  </p>
                )}
                <Button 
                  onClick={handleContinue}
                  className={cn("w-full text-white font-bold h-12 rounded-2xl", isCorrect ? "bg-emerald-500 hover:bg-emerald-600" : "bg-red-500 hover:bg-red-600")}
                >
                  Continuar
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!isChecked && (
          <div className="px-4 py-4 pb-safe bg-white border-t border-slate-100 relative z-20 shadow-[0_-8px_30px_rgb(0,0,0,0.04)]">
            <Button
              className={cn("w-full font-bold h-12 rounded-2xl shadow-sm transition-all", (exercise.type === 'flashcard' && !isFlipped) ? "opacity-50 pointer-events-none bg-slate-100 text-slate-400" : "bg-pink-500 hover:bg-pink-600 text-white")}
              variant="default"
              disabled={!selectedAnswer && exercise.type !== 'flashcard' && exercise.type !== 'text_info'}
              onClick={handleCheck}
            >
              {exercise.type === 'flashcard' ? "Continuar" : "Verificar"}
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
